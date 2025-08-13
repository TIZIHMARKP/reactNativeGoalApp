import { StyleSheet, View, Text, Pressable } from "react-native";

function GoalItem(props) {
    return(
        <View style={styles.goalItem} >
            <Pressable 
                android_ripple={{color: '#ddd'}}  // for android animation
                style={({ pressed }) => pressed && styles.pressedItem}
                onPress={props.onDeleteItem.bind(this, props.id)}
            >
                <Text style={styles.goalText}>{props.text}</Text>
            </Pressable>
        </View>
    );
}

export default GoalItem

const styles = StyleSheet.create({
    goalItem: {
        margin: 8,
        borderRadius: 6,
        backgroundColor: '#5e0acc',
        // backgroundColor: '#5e0acc',
      },
      pressedItem: {   // for IOS styling of animation
        opacity: 0.5
      },
      goalText: {
        color: 'white',
        padding: 8,

      }
});