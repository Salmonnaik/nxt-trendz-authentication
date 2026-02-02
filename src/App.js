import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import ProctedRoute from './components/ProctedRoute'
import Products from './components/Products'
import Cart from './components/Cart'
import Home from './components/Home'
import NotFound from './components/NotFound'

import './App.css'

const App = () => (
  <BrowserRouter>
    <Switch>
      <ProctedRoute exact path="/login" component={LoginForm} />
      <ProctedRoute exact path="/" component={Home} />
      <ProctedRoute exact path="/products" component={Products} />
      <ProctedRoute exact path="/cart" component={Cart} />
      <Route exact path="/not-found" component={NotFound} />
      <Redirect to="/not-found" />
    </Switch>
  </BrowserRouter>
)

export default App
