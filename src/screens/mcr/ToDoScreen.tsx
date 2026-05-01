import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from 'react-native'
import React, {useState} from 'react'

type Todo = {
    id: string;
    title: string;
    completed: boolean;
}

const ToDoScreen = () => {

    const [text, setText] = useState('');
    const [todos, setTodos] = useState<Todo[]>([]);

    const addToDo = () => {
        if (!text.trim()) return;

        const newToDo = {
            id: Date.now().toString(),
            title: text,
            completed: false
        }

        setTodos([newToDo, ...todos])
        setText('')
    }

    const onToggle = (id: string) => {
        //console.log(item);
        const updated = todos.map((todo) => {
            return todo.id === id ? {...todo, completed: !todo.completed} : todo
        })
        setTodos(updated);
    }

    const onDelete = (id: string) => {
        const updated = todos.filter((todo) => todo.id !== id)
        setTodos(updated)
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do Screen</Text>
      <View style={styles.todoContainer}>
      <TextInput 
      style={styles.input}
      placeholder='Enter your tasks...'
      value={text}
      onChangeText={setText}
      />
      <TouchableOpacity style={styles.button} onPress={addToDo}>
        <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList 
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <View style={styles.row}>
            <TouchableOpacity onPress={() => onToggle(item.id)}>
            <Text style={[styles.todoText, item.completed && styles.completed]}>{item.title}</Text>
            </TouchableOpacity>
          
          <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>❌</Text>
        </TouchableOpacity>
        </View>
    )}
      />
    </View>
  )
}

export default ToDoScreen

const styles = StyleSheet.create({

    container: {
        margin: 20,
        marginTop: 40,
        padding: 20,
    },
    title: {
        textAlign: "center",
        fontSize: 24
    },
    todoContainer: {
        margin: 38
    },
    input: {
        borderWidth: 1,
        padding: 10
    },
    button: {
        backgroundColor: "#000",
        alignItems: 'center',
        marginTop: 10,
        padding: 10,
    },
    buttonText: {
        color: "#fff",
    },
    todoText: {
        fontSize: 18,
        marginVertical: 5,
      },
    completed: {
        textDecorationLine: 'line-through',
        color: 'gray',
      }, 
      row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      
      delete: {
        fontSize: 18,
      },
})
