import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  SafeAreaView,
} from 'react-native';

const SIZE = 3;

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const scaleAnim = useState(() => board.map(() => new Animated.Value(1)))[0];

  useEffect(() => {
    const result = calculateWinner(board);
    if (result) setWinner(result);
    else if (!board.includes(null)) setWinner('Draw');
  }, [board]);

  const handlePress = (index) => {
    if (board[index] || winner) return;

    Animated.sequence([
      Animated.timing(scaleAnim[index], {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim[index], {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>

      <View style={styles.grid}>
        {board.map((cell, index) => (
          <Animated.View
            key={index}
            style={{ transform: [{ scale: scaleAnim[index] }] }}
          >
            <TouchableOpacity
              style={styles.cell}
              onPress={() => handlePress(index)}
            >
              <Text
                style={[
                  styles.cellText,
                  cell === 'X' ? styles.xText : styles.oText,
                ]}
              >
                {cell}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      <Text style={styles.status}>
        {winner
          ? winner === 'Draw'
            ? "It's a Draw!"
            : `Winner: ${winner}`
          : `Next Turn: ${isXNext ? 'X' : 'O'}`}
      </Text>

      <TouchableOpacity style={styles.resetBtn} onPress={resetGame}>
        <Text style={styles.resetText}>Restart Game</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 300,
  },
  cell: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e293b',
  },
  cellText: {
    fontSize: 42,
    fontWeight: 'bold',
  },
  xText: {
    color: '#38bdf8',
  },
  oText: {
    color: '#f43f5e',
  },
  status: {
    marginTop: 20,
    fontSize: 20,
    color: '#fff',
  },
  resetBtn: {
    marginTop: 20,
    backgroundColor: '#22c55e',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  resetText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});

