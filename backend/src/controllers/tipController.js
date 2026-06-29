const database = require("../database/connection");
const tipService = require("../services/tipService");

function roundToTwo(value) {
  return Number(Number(value || 0).toFixed(2));
}

function status(request, response) {
  return response.status(200).json({
    message: "API da calculadora de gorjetas está funcionando"
  });
}

function calculate(request, response) {
  try {
    const { billAmount, tipPercentage, peopleCount } = request.body;

    const result = tipService.calculateTip(
      billAmount,
      tipPercentage,
      peopleCount
    );

    const query = `
      INSERT INTO tips (
        bill_amount,
        tip_percentage,
        people_count,
        tip_amount,
        total_amount,
        amount_per_person
      ) VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
      result.billAmount,
      result.tipPercentage,
      result.peopleCount,
      result.tipAmount,
      result.totalAmount,
      result.amountPerPerson
    ];

    database.run(query, values, function (error) {
      if (error) {
        return response.status(500).json({
          message: "Erro ao salvar cálculo no banco de dados"
        });
      }

      return response.status(201).json({
        id: this.lastID,
        ...result
      });
    });
  } catch (error) {
    return response.status(400).json({
      message: error.message
    });
  }
}

function history(request, response) {
  const query = `
    SELECT
      id,
      bill_amount AS billAmount,
      tip_percentage AS tipPercentage,
      people_count AS peopleCount,
      tip_amount AS tipAmount,
      total_amount AS totalAmount,
      amount_per_person AS amountPerPerson,
      created_at AS createdAt
    FROM tips
    ORDER BY created_at DESC
  `;

  database.all(query, [], function (error, rows) {
    if (error) {
      return response.status(500).json({
        message: "Erro ao buscar histórico"
      });
    }

    return response.status(200).json(rows);
  });
}

function stats(request, response) {
  const query = `
    SELECT
      COUNT(*) AS totalCalculations,
      COALESCE(SUM(tip_amount), 0) AS totalTips,
      COALESCE(AVG(tip_percentage), 0) AS averageTipPercentage,
      COALESCE(AVG(amount_per_person), 0) AS averagePerPerson
    FROM tips
  `;

  database.get(query, [], function (error, row) {
    if (error) {
      return response.status(500).json({
        message: "Erro ao buscar métricas"
      });
    }

    return response.status(200).json({
      totalCalculations: row.totalCalculations,
      totalTips: roundToTwo(row.totalTips),
      averageTipPercentage: roundToTwo(row.averageTipPercentage),
      averagePerPerson: roundToTwo(row.averagePerPerson)
    });
  });
}

function remove(request, response) {
  const { id } = request.params;

  const query = `
    DELETE FROM tips
    WHERE id = ?
  `;

  database.run(query, [id], function (error) {
    if (error) {
      return response.status(500).json({
        message: "Erro ao remover cálculo"
      });
    }

    if (this.changes === 0) {
      return response.status(404).json({
        message: "Cálculo não encontrado"
      });
    }

    return response.status(200).json({
      message: "Cálculo removido com sucesso"
    });
  });
}

function clearHistory(request, response) {
  const query = `
    DELETE FROM tips
  `;

  database.run(query, [], function (error) {
    if (error) {
      return response.status(500).json({
        message: "Erro ao limpar histórico"
      });
    }

    return response.status(200).json({
      message: "Histórico apagado com sucesso"
    });
  });
}

module.exports = {
  status,
  calculate,
  history,
  stats,
  remove,
  clearHistory
};