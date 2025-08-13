import { useState } from 'react';
import { StyleSheet, View, FlatList, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';   // for status bar
import GoalItem from './compontents/GoalItem';
import GoalInput from './compontents/GoalInput';

export default function App() {

  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);



  function addGoalHandler(enteredGoalText) { 
      console.log(enteredGoalText);
      setCourseGoals((currentCourseGoals) => [
        ...currentCourseGoals,
        {text: enteredGoalText, id: Math.random().toString() },
      ])

      endAddGoalHandler();
    }

  function deleteGoalHandler(id){
    // console.log('DELETE');
    setCourseGoals(currentCourseGoals => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    })
  }

  // To start modal
  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  // to close modal when clicked on cancel
  function endAddGoalHandler(){
    setModalIsVisible(false);
  }



  return (
    <>
    <StatusBar style='dark' />
    <View style={styles.appContainer}>
      <Button title='Add New Goal' color="#a065ec" onPress={startAddGoalHandler} />
      <GoalInput visible={modalIsVisible} onAddGoal={addGoalHandler} onCancel={endAddGoalHandler}/>

      <View style={styles.goalsContainer} >
        <FlatList alwaysBounceVertical={false}
          data={courseGoals}
          renderItem={(itemData) => {
            return (
                <GoalItem text={itemData.item.text}
                id={itemData.item.id}
                onDeleteItem={deleteGoalHandler}
              />
            );
          }}
          keyExtractor={(item, index) => {
            return item.id;
          }}

        />
        
      </View>
    </View>
    </>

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