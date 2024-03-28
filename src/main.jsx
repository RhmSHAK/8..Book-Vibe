import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Start from './component/Start/Start.jsx';
import Home from './component/Home/Home.jsx';
import ErrorPage from './component/ErrorPage/ErrorPage.jsx';
import ListedBook from './component/ListedBook/ListedBook.jsx';
import PageToRead from './component/PageToRead/PageToRead.jsx';
import AddBookList from './component/AddBookList/AddBookList.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Start></Start>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
      },
      // {
      //   path: '/listed',
      //   element: <ListedBook></ListedBook>
      // },
       {
        path:'/pageRead',
        element: <PageToRead></PageToRead>
       },
       {
        path:'/:bookId',
        element:<ListedBook></ListedBook>,
        loader: ()=> fetch('card_data.json')
       },
       {
        path: '/listed',
        element: <AddBookList></AddBookList>
       }
    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <RouterProvider router={router} />
  </React.StrictMode>,
)
