import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [amount, setAmount] = useState("");
  const [remark, setRemark] = useState("");

  const [type, setType] = useState("expense");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const data = await AsyncStorage.getItem("transactions");
    if (data) setTransactions(JSON.parse(data));
  };

  const saveTransactions = async (data) => {
    setTransactions(data);
    await AsyncStorage.setItem("transactions", JSON.stringify(data));
  };

  const addTransaction = () => {
    if (!amount) return;

    const newTransaction = {
  id: Date.now().toString(),
  amount: parseFloat(amount),
  type,
  remark: remark || "No remark",
};


    const updated = [newTransaction, ...transactions];
    saveTransactions(updated);
    setAmount("");
    setRemark("");

  };

  const deleteTransaction = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    saveTransactions(updated);
  };

  const balance = transactions.reduce((total, t) => {
    return t.type === "income" ? total + t.amount : total - t.amount;
  }, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Expense Tracker</Text>

      <Text style={styles.balance}>Balance: ₹ {balance.toFixed(2)}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput
  style={styles.input}
  placeholder="Enter remark (e.g., Food, Salary)"
  value={remark}
  onChangeText={setRemark}
/>


      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeBtn, type === "income" && styles.income]}
          onPress={() => setType("income")}
        >
          <Text style={styles.btnText}>Income</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeBtn, type === "expense" && styles.expense]}
          onPress={() => setType("expense")}
        >
          <Text style={styles.btnText}>Expense</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={addTransaction}>
        <Text style={styles.btnText}>Add Transaction</Text>
      </TouchableOpacity>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              item.type === "income" ? styles.incomeCard : styles.expenseCard,
            ]}
            onPress={() => deleteTransaction(item.id)}
          >
            <Text style={styles.cardText}>
  {item.type.toUpperCase()} ₹ {item.amount}
</Text>
<Text style={styles.remarkText}>{item.remark}</Text>

          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
  },
  balance: {
    fontSize: 20,
    textAlign: "center",
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  typeBtn: {
    flex: 1,
    padding: 12,
    margin: 5,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#ccc",
  },
  income: {
    backgroundColor: "green",
  },
  expense: {
    backgroundColor: "red",
  },
  addBtn: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
  },
  incomeCard: {
    backgroundColor: "#d4edda",
  },
  expenseCard: {
    backgroundColor: "#f8d7da",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardText: {
  fontSize: 16,
  fontWeight: "bold",
},

remarkText: {
  fontSize: 12,
  color: "#555",
  marginTop: 4,
},

});
