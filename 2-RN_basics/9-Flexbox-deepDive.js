import { StyleSheet, Text, View, TextInput ,Button  } from 'react-native';

export default function App() {
  return (
    <View style={{ padding: 50, flexDirection: 'row-reverse', width: '80%', height: 300, justifyContent: 'space-around', alignItems: 'stretch' }}>
         <View
          style={{
            backgroundColor: 'red',
            flex: 1,
            // width: 100,
            // hight: 100,
            justifyContent: 'center',
            alignItems: 'center'
          }}
         >
          <Text>1</Text>
         </View>
         <View
          style={{
            backgroundColor: 'blue',
            flex: 2,
            // width: 100,
            // hight: 100,
            justifyContent: 'center',
            alignItems: 'center'
          }}
         >
          <Text>1</Text>
         </View>
         <View
          style={{
            backgroundColor: 'green',
            flex: 3,
            // width: 100,
            // hight: 100,
            justifyContent: 'center',
            alignItems: 'center'
          }}
         >
          <Text>1</Text>
         </View>
    </View>
  );
}

