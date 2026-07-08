import React from "react";
import Header from "./componenets/header"
import Main from "./componenets/Main"

export default function App(){
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return(
    <>
    <Header onOpenDrawer={() => setIsDrawerOpen(true)} />
    <Main isDrawerOpen={isDrawerOpen} setIsDrawerOpen={setIsDrawerOpen} />
    </>
  )
}