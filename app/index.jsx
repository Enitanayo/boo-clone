import { StyleSheet, Text, View, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react'
import profile from '../assets/profile.jpg'
import search from '../assets/search (1).png'
import alarm from '../assets/alarm.png'
import greaterThan from '../assets/greater-than.png'
import group from '../assets/refer.png'
import visibilityoff from '../assets/visibilityoff.png'
import euro from '../assets/euro.png'
import barchart from '../assets/barChart.png'
import payment from '../assets/payments.png'
import hrule from '../assets/hrule.png'

const index = () => {
  return (
    <SafeAreaView style={styles.container}>
        <View style={{flexDirection:'row', marginBottom:10, alignItems:'center'}}>
            <View style={{flexDirection:'row'}}>
                <Image source={profile} style={{width:30, height:30, borderRadius:10, marginRight:10, marginLeft:10}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight: 'bold', marginRight:10}}>Enitanayo A.</Text>
                <Image source={greaterThan} style={{width:20, height:20}}></Image>
            </View>
            <View style={{flexDirection:'row',flex:1, justifyContent:'flex-end'}}>
                <Image source={search} style={{width:25, height:25, marginLeft:10, marginRight:10}}></Image>
                <Image source={alarm} style={{width:25, height:25, marginLeft:10, marginRight:10}}></Image>
            </View>
            
        </View>
        <View style={styles.topBoxes}>
            <View style={styles.topBox}></View>
            <View style={styles.topBox}></View>
            <View style={styles.topBox}></View>
            <View style={styles.topBox}></View>
        </View>
        <View style={styles.costBox}>
            <View style={{ flexDirection:'row', padding:10, marginBottom:10, alignItems:'center'}}>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight: 'bold'}}>Your total wealth </Text>
                <Text style={{ color:'green', fontSize:20, fontWeight: 'bold'}}>in NGN</Text>
            </View>
            <View style={{ flexDirection:'row', paddingLeft:10, marginBottom:10, alignItems:'flex-end'}}>
                <Image source={euro} style={{width:20, height:30, marginRight:5, marginBottom:5}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:35, fontWeight: 'bold'}}>100,000</Text>
                <Text style={{ color:'#565555ff', fontSize:20, fontWeight: 'bold', marginBottom:4}}> .00</Text>
                <Image source={visibilityoff} style={{width:30, height:30, marginBottom:5, marginLeft:5}}></Image>
            </View>
            <View style={styles.costBoxButtons}>
                <View style={styles.costBoxAdd}>
                    <Text style={{color:'#ffffffff', fontSize:20, fontWeight: 'bold'}}>  +  Add money</Text>
                </View>
                <View style={styles.costBostWithdraw}>
                    <Text style={{color:'#ffffffff', fontSize:20, fontWeight: 'bold'}}>  -  Withdraw</Text>
                </View>
            </View>
        </View>
        <View style={styles.ReferralsBox}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <View style={{width:50, height:50, borderRadius:10,marginRight:10, backgroundColor:'#eb7a42ff', alignItems:'center', justifyContent:'center'}}>
                    <Image source={group} style={{width:30, height:30}}></Image>
                </View>
                <Text style={{color:'#c3c3c3ff', fontSize:20}}>Referrals</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'flex-end', alignItems:'center'}}>
                <Image source={euro} style={{width: 10, height:20, marginRight:5}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight:'bold'}}>0.00</Text>
            </View>
        </View>
        <View style={{flexDirection:'row', marginBottom:10, alignItems:'center'}}>
            <View style={{flexDirection:'row'}}>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight: 'bold', marginRight:10, marginLeft:10}}>Portfolio</Text>
            </View>
            <View style={{flexDirection:'row',flex:1, justifyContent:'flex-end'}}>
                <Text style={{color:'#004102ff', fontSize:20, fontWeight: 'bold', marginRight:10, marginLeft:10}}>+ New Investment</Text>
            </View>
        </View>
        <View style={styles.ReferralsBox}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <View style={{width:50, height:50, borderRadius:10,marginRight:10, backgroundColor:'#51230cff', alignItems:'center', justifyContent:'center'}}>
                    <Image source={barchart} style={{width:30, height:30}}></Image>
                </View>
                <Text style={{color:'#c3c3c3ff', fontSize:20}}>US Stocks</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'flex-end', alignItems:'center'}}>
                <Image source={euro} style={{width: 10, height:20, marginRight:5}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight:'bold'}}>65.90</Text>
            </View>
        </View>
        <View style={{flexDirection:'row', marginBottom:10, alignItems:'center'}}>
            <View style={{flexDirection:'row'}}>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight: 'bold', marginRight:10, marginLeft:10}}>Cash</Text>
            </View>
        </View>
        <View style={styles.cashBox}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <View style={{width:50, height:50, borderRadius:10,marginRight:10, backgroundColor:'#b2cdfdff', alignItems:'center', justifyContent:'center'}}>
                    <Image source={payment} style={{width:30, height:30}}></Image>
                </View>
                <Text style={{color:'#c3c3c3ff', fontSize:20}}>US Stocks</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'flex-end', alignItems:'center'}}>
                <Image source={euro} style={{width: 10, height:20, marginRight:5}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight:'bold'}}>65.90</Text>
            </View>
        </View>
        <Image source={hrule} style={{width:80, height:5}}></Image>
        <View style={styles.cashBox}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <View style={{width:50, height:50, borderRadius:10,marginRight:10, backgroundColor:'#b2cdfdff', alignItems:'center', justifyContent:'center'}}>
                    <Image source={payment} style={{width:30, height:30}}></Image>
                </View>
                <Text style={{color:'#c3c3c3ff', fontSize:20}}>US Stocks</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'flex-end', alignItems:'center'}}>
                <Image source={euro} style={{width: 10, height:20, marginRight:5}}></Image>
                <Text style={{color:'#c3c3c3ff', fontSize:20, fontWeight:'bold'}}>65.90</Text>
            </View>
        </View>
    </SafeAreaView>
    
  )
}

export default index

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent:'flex-start', 
        backgroundColor: 'black',
        padding:10
    },
    topBoxes:{
        flexDirection:'row'
    },
    topBox:{
        width:90,
        height:90,
        backgroundColor: '#00A239',
        margin:5,
        marginBottom:20,
        borderRadius:10
    },
    costBox:{
        backgroundColor:'#232323ff',
        width:390,
        height:180,
        margin:5,
        borderRadius:10, 
        marginBottom:20
    },
    costBoxButtons:{
        flexDirection:'row',
        justifyContent:'center'
    },
    costBoxText:{
        fontSize:50,
        color:'#adadadff'
    },
    costBoxAdd:{
        width:170,
        height:50,
        backgroundColor: '#1f551aff',
        margin:5,
        marginBottom:10,
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
    },
    costBostWithdraw:{
        width:170,
        height:50,
        backgroundColor: '#00A239',
        margin:5,
        marginBottom:10,
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
    },
    ReferralsBox:{
        backgroundColor:'#232323ff',
        width:390,
        height:100,
        margin:5,
        borderRadius:10,
        padding:10,
        marginBottom:20,
        flexDirection:'row',
        alignItems:'center'
    },
        cashBox:{
        backgroundColor:'#232323ff',
        width:390,
        height:100,
        
        borderRadius:10,
        padding:10,
        flexDirection:'row',
        alignItems:'center'
    }
})	