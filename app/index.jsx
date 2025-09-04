import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';

import Logo from '../assets/img/sheeb.jpg';

const Home = () => {
  const [board, setBoard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSudoku = async () => {
      try {
        const response = await fetch(
          "https://api.api-ninjas.com/v1/sudokugenerate?difficulty=easy",
          { 
            headers: {
            "X-Api-Key": "8WZkmao/ZMsPef1ExEIARw==4zWb5plsQtnmptOP", // replace with your real key
            },
          }
        );

        const data = await response.json();

        // 🔍 Debugging — log the entire response
        console.log("API response:", data);

        setBoard(data.puzzle); // API returns a 2D array
      } catch (error) {
        console.error("Error fetching sudoku:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSudoku();
  }, []);

  if (loading) {
    console.log('tis loading');
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {board && board.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, colIndex) => (
            <View key={colIndex} style={styles.cell}>
              <Text style={styles.number}>{cell === 0 ? "" : cell}</Text>
            </View>
          ))}
        </View>
      ))}

      <Image source={Logo} style={styles.img}/>
      <Text style={styles.text}>i'm</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>so</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardText}>hungrii</Text>
      </View>

      <Link href="/login">Log In Page</Link>
    </View>
  )
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'teal'
  },
  row: { 
    backgroundColor: 'red', fontSize: 18, padding: 20, textAlign: "center" 
  },
  img: {
    width: 300
  },
  text: {
    fontSize: 100,
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: 'white',
    width: 200
  },
  cardText: {
    fontSize: 36
  }
})