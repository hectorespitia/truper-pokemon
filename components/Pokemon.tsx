import axios from 'axios';
import {useState, useEffect} from 'react';
import { StyleSheet, Text, View, Dimensions, Image, TouchableOpacity, FlatList } from 'react-native';

const styles = StyleSheet.create({
    
    containerPokemon:{
      marginTop:10,
    },
    avatar:{
        borderColor:'black',
        width: Dimensions.get('screen').width * 0.45,
        height:100,
        resizeMode:'contain',
    },
    namePokemon:{
        flexDirection:'row',
        alignItems:'center',
        fontSize:20,
        justifyContent:'space-evenly',
    },
    containerAvatar:{
        flexDirection:'row',
        justifyContent:'space-between',

    },
    moves:{
        fontWeight: 'bold',
        fontSize:20,
        color:'black',
    },
    cerrar:{
        alignItems:'flex-end',
        width:'100%',
       
    },
    text:{
        fontWeight: 'bold',
        fontSize:20,
        color:'black',
    },
    containerMoves:{
        borderColor: 'gray',
        borderRadius: 10,
        borderWidth:1,
        padding:20,
        backgroundColor: 'rgba(0,0,0, 0.3)',
        marginTop:20,
    },
    listMoves:{
        marginTop:20,
        height:400,
    }
  })

const Pokemon = ({pokemon, showPokemon}) =>{

    const [id, setId]=useState('');
    const [weight, setWeight]=useState('');
    const [height, setHeight]=useState('');
    const [avatar, setAvatar]=useState('');
    const [avatarBack, setAvatarBack]=useState('');
    const [moves, setMoves]=useState([]);

    const getData = () => {
        axios.get(pokemon.url).then(response => {

            setId(response.data.id)
            setWeight(response.data.weight);
            setHeight(response.data.height);
            setAvatar(response.data.sprites.front_default);
            setAvatarBack(response.data.sprites.back_default)

            const movimientos=[];

            for(let i=0; i<response.data.moves.length; i++){
                movimientos.push(response.data.moves[i].move.name);
            }
            setMoves(movimientos);
        })
        .catch(error => {
        // Handle error
        console.error('Error fetching data:', error);
        });
    }

    useEffect(()=>{
        getData();
    }, [])

    const regresar = () =>{
        showPokemon(true);
    }

    const renderItem = ({item}) => {
        return (<Text>{item}</Text>)
      }

    return (<View style={styles.containerPokemon}>
        <View style={styles.cerrar}><TouchableOpacity onPress={regresar}><Text style={styles.text}>X</Text></TouchableOpacity></View>
        <View style={styles.namePokemon}>
            <Text>ID:{id}</Text>
            <Text>Nombre: {pokemon.name}</Text>
        </View>
        <View style={styles.containerAvatar}>
            <Image source={{uri:avatar}} style={styles.avatar}/>
            <Image source={{uri:avatarBack}} style={styles.avatar}/>
        </View>
        
        <Text>Peso: {weight}</Text>
        <Text>Altura: {height}</Text>

        <View style={styles.containerMoves}>
            <Text style={styles.moves}>Movimientos</Text>
            <FlatList data={moves} renderItem={renderItem} style={styles.listMoves} />
            {/*moves.map((move, ind)=><Text key={ind}>{move}</Text>)*/}
        </View>

      </View>)
 
}

export default Pokemon;