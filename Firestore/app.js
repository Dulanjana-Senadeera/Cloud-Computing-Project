import {  initializeApp  } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js"  ;
import {  getFirestore,  collection, addDoc,  onSnapshot, query,  orderBy, doc,  deleteDoc }  from  'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js'

const firebaseConfig  =  {
    apiKey :  "AIzaSyDbxSedv6h5TgC-D6zeRidkMp5_Vij-Ezw" ,
    authDomain :  "firestore-moviez.firebaseapp.com",
    projectId :  "firestore-moviez",
    storageBucket :  "firestore-moviez.firebasestorage.app",
    messagingSenderId :  "1028384825963",
    appId :  "1:1028384825963:web:303e829ca59d1880dfc72e"
};

const app  =  initializeApp(firebaseConfig) ;
const db  =  getFirestore(app) ;

const q =  query(collection(db,  "movies"),  orderBy("movie_name")) ;
onSnapshot(q,  (snapshot)  => {
    $('#reviewList').empty() ;
    
    snapshot.forEach((doc)  => {
        const data  = doc.data() ;
        const id  = doc.id;
        
        let row  = `<tr>
            <td>${data.movie_name} </td>
            <td>${data.movie_rating}/5</td>
            <td>${data.movie_date} </td>
            <td><button class =  "btn-delete" onclick =  "deleteReview('${id}')">Delete</button></td>
        </tr>`;
        $('#reviewList').append(row) ;
    });

    $('#mainTitle').html(snapshot.size  + " Reviews in the list ") ;
});

$("#addButton").click(async function()  {
    const name  =  $("#movieName").val() ;
    const rating  =  parseInt($("#movieRating").val()) ;
    const currentDate  =  new Date().toLocaleString(); 

    if (name ==  "") {
        alert( "Please enter a movie name" ) ;
        return;
    }

    try {
        await addDoc( collection( db, "movies" ), {
            movie_name : name,
            movie_rating : rating,
            movie_date  : currentDate
        });
        $("#movieName").val('') ;
        $("#movieRating").val('1') ;
    } catch (e) {
        console.error( "Error adding document: ", e)  ;
    }
});


window.deleteReview  =  async (id)  => {
    if (confirm( "Are you sure you want to delete this movie?"  )) {
        await deleteDoc(doc(db,  "movies",  id)) ;
    }
};