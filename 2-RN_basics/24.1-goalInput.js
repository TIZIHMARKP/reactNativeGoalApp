import { View, TextInput, Button, StyleSheet, Modal } from "react-native"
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
                <TextInput style={styles.textInput}
                    placeholder='Your course goal'
                    onChangeText={goalInputHandler}
                    value={enteredGoalText}
                />
                <Button title="Add Goal" onPress={addGoalHandler} />  {/* onAddGoal will whole a funtion as a value that will be executed upon a press */}
            </View>
        </Modal>
    )
}

export default GoalInput

const styles = StyleSheet.create({
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc"
      },
      textInput: {
        borderWidth: 1,
        borderColor: '#cccccc',
        width: '70%',
        marginRight: 8,
        padding: 8
      },
   
})