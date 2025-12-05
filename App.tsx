import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from 'react-native';
import Item from './components/Item'; 
import Pokemon from './components/Pokemon';


const styles = StyleSheet.create({
  containerMain:{
    width:'100%',
    padding:20,
    marginTop:40,
  },
  containerPokemon:{
    marginTop:10,
  }

})



export default function App() {

  const [pokemon, setPokemon]=useState([]);
  const [mostrar, setMostrar]=useState(true);
  const [currentPokemon, setCurrentPokemon] = useState(null);

  const pkm= [
    {
      name:'pm1'
    },
    {
      name:'pm2'
    }
    ,{
      name:'pm3'
    }
  ]

  useEffect(() =>{
    const getPokemon = () => {
      axios.get('https://pokeapi.co/api/v2/pokemon').then(response => {
        setPokemon(response.data.results);
      })
      .catch(error => {
        // Handle error
        console.error('Error fetching data:', error);
      });
    }
    getPokemon();
  }, [])

  /*const renderItem = ({item})=>{  
    return (<View>
              <Text>ID:<Text>
              <Text>Nombre: {item.id}<Text>
              <Text>Peso:<Text>
            <View>)

  };*/

  const showPokemon = (pokemon)  => {
    setCurrentPokemon(pokemon);
    setMostrar(false);
  }

  const renderItem = ({item}) => {
    return (<Item pokemon={item} showPokemon={showPokemon} />)
  }

  return (
    <View style={styles.containerMain}>
      {mostrar?<FlatList data={pokemon} renderItem={renderItem} />: <Pokemon pokemon={currentPokemon} showPokemon={setMostrar}/>}
    </View>
  );
}


