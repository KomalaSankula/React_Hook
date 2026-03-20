import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Count from './BuildCounter'
import LiveCharactor from './LiveCharactor'
import PasswordToggle from './Toggile'
import DynamicList from './DynamicList'
import ShowMoreLess from './ShowMore'
import MultiStepForm from './MaltiStepForm'
import TodoApp from './TodoApp'
import DependentDropdown from './Dropdown'
import ShoppingCart from './Product'
import ModalManager from './ModelManager'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <Count/>
  <LiveCharactor/>
  <PasswordToggle/>
  <DynamicList/>
  <ShowMoreLess/>
  <MultiStepForm/>
  <TodoApp/>
  <DependentDropdown/>
  <ShoppingCart/>
  <ModalManager/>
  </StrictMode>,
)
