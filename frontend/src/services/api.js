import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;
const storageKey = "tipsmart_history";

const httpClient = apiUrl
  ? axios.create({
      baseURL: apiUrl
    })
  : null;

function getLocalHistory() {
  const data = localStorage.getItem(storageKey);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}

function saveLocalHistory(history) {
  localStorage.setItem(storageKey, JSON.stringify(history));
}

function roundToTwo(value) {
  return Number(Number(value || 0).toFixed(2));
}

function calculateTip(data) {
  const billAmount = Number(data.billAmount);
  const tipPercentage = Number(data.tipPercentage);
  const peopleCount = Number(data.peopleCount);

  if (!billAmount || billAmount <= 0) {
    throw new Error("O valor da conta deve ser maior que zero");
  }

  if (tipPercentage < 0) {
    throw new Error("A porcentagem da gorjeta não pode ser negativa");
  }

  if (!peopleCount || peopleCount <= 0) {
    throw new Error("A quantidade de pessoas deve ser maior que zero");
  }

  const tipAmount = billAmount * (tipPercentage / 100);
  const totalAmount = billAmount + tipAmount;
  const amountPerPerson = totalAmount / peopleCount;

  return {
    id: Date.now(),
    billAmount: roundToTwo(billAmount),
    tipPercentage: roundToTwo(tipPercentage),
    peopleCount,
    tipAmount: roundToTwo(tipAmount),
    totalAmount: roundToTwo(totalAmount),
    amountPerPerson: roundToTwo(amountPerPerson),
    createdAt: new Date().toISOString()
  };
}

function getLocalStats() {
  const history = getLocalHistory();

  const totalCalculations = history.length;
  const totalTips = history.reduce((sum, item) => sum + item.tipAmount, 0);
  const averageTipPercentage =
    totalCalculations === 0
      ? 0
      : history.reduce((sum, item) => sum + item.tipPercentage, 0) /
        totalCalculations;
  const averagePerPerson =
    totalCalculations === 0
      ? 0
      : history.reduce((sum, item) => sum + item.amountPerPerson, 0) /
        totalCalculations;

  return {
    totalCalculations,
    totalTips: roundToTwo(totalTips),
    averageTipPercentage: roundToTwo(averageTipPercentage),
    averagePerPerson: roundToTwo(averagePerPerson)
  };
}

const api = {
  async get(path) {
    if (httpClient) {
      return httpClient.get(path);
    }

    if (path === "/status") {
      return {
        data: {
          message: "Frontend em modo demo"
        }
      };
    }

    if (path === "/tips/history") {
      return {
        data: getLocalHistory()
      };
    }

    if (path === "/tips/stats") {
      return {
        data: getLocalStats()
      };
    }

    throw new Error("Rota não encontrada");
  },

  async post(path, data) {
    if (httpClient) {
      return httpClient.post(path, data);
    }

    if (path === "/tips/calculate") {
      const result = calculateTip(data);
      const history = getLocalHistory();

      saveLocalHistory([result, ...history]);

      return {
        data: result
      };
    }

    throw new Error("Rota não encontrada");
  },

  async delete(path) {
    if (httpClient) {
      return httpClient.delete(path);
    }

    if (path === "/tips/history") {
      saveLocalHistory([]);

      return {
        data: {
          message: "Histórico apagado com sucesso"
        }
      };
    }

    if (path.startsWith("/tips/history/")) {
      const id = Number(path.replace("/tips/history/", ""));
      const history = getLocalHistory();
      const filteredHistory = history.filter((item) => item.id !== id);

      saveLocalHistory(filteredHistory);

      return {
        data: {
          message: "Cálculo removido com sucesso"
        }
      };
    }

    throw new Error("Rota não encontrada");
  }
};

export default api;