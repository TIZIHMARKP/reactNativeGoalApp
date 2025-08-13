import { useState } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import GoalItem from './compontents/GoalItem';
import GoalInput from './compontents/GoalInput';

export default function App() {

  const [courseGoals, setCourseGoals] = useState([]);



  function addGoalHandler(enteredGoalText) { 
      console.log(enteredGoalText);
      setCourseGoals((currentCourseGoals) => [
        ...currentCourseGoals,
        {text: enteredGoalText, id: Math.random().toString() },
      ])
    }

  function deleteGoalHandler(){
    console.log('DELETE');
  }


  return (
    <View style={styles.appContainer}>

      <GoalInput onAddGoal={addGoalHandler} />

      <View style={styles.goalsContainer} >
        <FlatList alwaysBounceVertical={false}
          data={courseGoals}
          renderItem={(itemData) => {
            return (
              <GoalItem text={itemData.item.text} onDeleteItem={deleteGoalHandler} />
            );
          }}
          keyExtractor={(item, index) => {
            return item.id;
          }}

        />
        
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 30,

  },

  goalsContainer: {
    flex: 4
  },
  
});