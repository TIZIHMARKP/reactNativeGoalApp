import { View, TextInput, Button, StyleSheet, Modal, Image } from "react-native"
import { useState } from 'react';


function GoalInput(props){
    const [enteredGoalText, setEnteredGoalText] = useState('') // useState is set initially to an empty string because it is the initial input state of the user

    function goalInputHandler(enteredText) { 
        // console.log(enteredText)
        setEnteredGoalText(enteredText);
    }

    function addGoalHandler(){
        props.onAddGoal(enteredGoalText);
        setEnteredGoalText('');
    }

    return(
        <Modal visible={props.visible} animationType="slide">
            <View style={styles.inputContainer} >
                <Image style={styles.image} source={require('../assets/images/goal-1.jpg')}/>
                <TextInput style={styles.textInput}
                    placeholder='Your course goal'
                    onChangeText={goalInputHandler}
                    value={enteredGoalText}
                />
                <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                        <Button title="Cancel" onPress={props.onCancel} color='#f31282'/>  {/* prop name(onCancel) is your choice to name */}
                    </View>
                    <View style={styles.button}>
                        <Button title="Add Goal" onPress={addGoalHandler} color='blue' />
                    </View>
                    
                </View>
                
            </View>
        </Modal>
    )
}

export default GoalInput

const styles = StyleSheet.create({
    inputContainer: {
        flex: 1,
        // flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#311b6b'
        // backgroundColor: '#999'
      },
      image: {
        width: 100,
        height: 70,
        margin: 20
      },
      textInput: {
        borderWidth: 1,
        // borderColor: '#cccccc',
        borderColor: '#e4d0ff',
        backgroundColor: '#e4d0ff',
        color: '#120438',
        width: '100%',
        borderRadius: 6,
        // marginRight: 8,
        padding: 16
      },
      buttonContainer: {
        flexDirection: 'row',
        marginTop: 16,

      },
      button: {
        width: '40%',
        marginHorizontal: 8
      }
   
})