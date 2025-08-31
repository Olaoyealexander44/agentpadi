import { createBrowserRouter } from "react-router-dom";
import Layout from "./src/components/layout/Layout";

import React, { Children } from 'react'

 const Router = createBrowserRouter ([ {
path: "/",
element: <App/>,
children: [
{
path:"/",
element: <Layout />,
children: [
{
path: "/component",
element:
}
]
}
],
 },

 ]);

export default Router