import { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

const GLOBAL_FONT = 'Comic Sans MS'; 

//* COLOR RANDOMIZER * //
const SURPRISE_COLORS = [
  '#ff9d00', 
  '#ff007f', 
  '#9d00ff', 
  '#00e5ff', 
  '#ffff00', 
  '#ff3333', 
];

export default function App() {
  const [name, setName] = useState('');
  const [textColor, setTextColor] = useState('#00ffb3');

  const handleTextChange = (text) => {
    setName(text);

    if (text.trim().length > 0) {
      // random colors starts here
      const randomIndex = Math.floor(Math.random() * SURPRISE_COLORS.length);
      setTextColor(SURPRISE_COLORS[randomIndex]);
    } else {
      // Reset back to original mint green if text input is clear
      setTextColor('#00ffb3');
    }
  };

  return (
    <View style={s.screen}>
      <View style={s.frameCard}>
        
        <Image
          source={{ uri: 'https://64.media.tumblr.com/693c3efe885f231761a4735c60e38be8/30185c898949ea1b-7c/s1280x1920/e8c7c3d50afc0815adf264362c152dd29d94886a.pnj' }}
          style={s.photo}
        />

        <TextInput
          placeholder="Type your name..."
          placeholderTextColor="#005a44" 
          onChangeText={handleTextChange} 
          style={s.input}
        />

        {/* Overriding the text color directly with the dynamic 'textColor' state */}
        <Text style={[s.name, { color: textColor }]}>
          Hello, {name || "Stranger"}!
        </Text>
        
        <Text style={[s.bio, { color: textColor }]}>
          Welcome to my profile! Did you know every key you type in changes the color of this BIO? Pretty cool huh? :)
        </Text>

      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    backgroundColor: '#001c1c' 
  },
  frameCard: {
    width: '85%',              
    padding: 24,               
    alignItems: 'center',      
    justifyContent: 'center',  
    borderWidth: 2,            
    borderColor: '#00ffb3',    
    borderRadius: 16,          
    backgroundColor: '#002424', 
  },
  photo: { 
    width: 120, 
    height: 120, 
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#00ffb3',
    marginBottom: 10,          
  },
  input: {
    fontFamily: GLOBAL_FONT,
    height: 40,
    marginVertical: 15,        
    borderWidth: 1,
    borderColor: '#00ffb3',   
    backgroundColor: '#002e2e', 
    color: '#00ffb3',         
    padding: 10,
    width: '90%',              
    borderRadius: 6,
  },
  name: { 
    fontFamily: GLOBAL_FONT,
    fontSize: 22, 
    fontWeight: 'bold', 
    marginTop: 5,
    textAlign: 'center'
  },
  bio: { 
    fontFamily: GLOBAL_FONT,
    fontSize: 14, 
    textAlign: 'center',       
    marginTop: 8,
    paddingHorizontal: 10,     
  }
});