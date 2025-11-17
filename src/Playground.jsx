import React from 'react'
import Header from './components/playground/Header'
import Products from './components/playground/Products'
import Quotes from './components/playground/Quotes'
import Footer from './components/playground/Footer'
import Dashboard from './components/playground/Dashboard'
import Login from './components/playground/Login'
import { useState } from 'react'
import Swal from 'sweetalert2'


const Playground = () => {
  const products = ['samsung tab', '10kg of fish', 'macbook pro', 'galaxy fold'];



  const posts = [
    {
      id: 1,
      title: "Never Give Up",
      summary: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
      poster: " Winston Churchill",
      date: "september 30 1967"
    },
    {
      id: 2,
      title: "Destiny is you",
      summary: "The only person you are destined to become is the person you decide to be.",
      poster: " Ralph Waldo Emerson",
      date: "August 30 1998"
    },
    {
      id: 3,
      title: "Hardwork is life",
      summary: "The only place you find success before work is in the dictionary",
      poster: "May V. Smith",
      date: "June 30 2000"
    },
    {
      id: 4,
      title: "Dont Dream it, Work it!",
      summary: "I never dreamed about success. I worked for it",
      poster: "Estée Lauder",
      date: "June 30 2000"
    },
  ];

  const isLoggedIn = true;
  const [bal, setBal] = useState('');
  const [amount, setAmount] = useState('')

  function deposit() {

    if (amount < 1) {
      Swal.fire({
        title: 'Invalid Amount',
        text: 'Please enter a valid amount to continue',
        icon: 'error',
        confirmButtonText: 'Okay'
      })
    } else {
      setBal(Number(bal) + Number(amount))

      Swal.fire({
        title: 'Succassful',
        text: 'Amount successfully Withdrawn',
        icon: 'success',
        confirmButtonText: 'Okay'
      })

    }
  }

  function withdraw() {
    if (amount > bal) {
      Swal.fire({
        title: 'Insufficient Funds',
        text: 'Enter a value less than or equal to your balance',
        icon: 'error',
        confirmButtonText: 'Okay'
      })
    } else {
      setBal(bal - amount)

      Swal.fire({
        title: 'Succassful',
        text: 'Amount successfully deposited',
        icon: 'success',
        confirmButtonText: 'Okay'
      })

    }

  }





  return (
    <>
      <Header balance={bal} />
      <Products products={products} />

      <button className="btn btn-danger mb-3" onClick={withdraw}>Withdraw</button><br />
      <input type="number" value={amount} onChange={(e) => { setAmount(e.target.value) }} />
      <button className="btn btn-success" onClick={deposit}>Deposit</button>
      <Quotes qs={posts} />
      {
        isLoggedIn ? <Dashboard /> : <Login />
      }
      <Footer balance={bal} />
    </>
  )
}

export default Playground