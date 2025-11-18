import Body from "@/components/Body"
import Header from "@/components/Header"
import Menusidebar from "@/components/Menusidebar"
import Searchbar from "@/components/Searchbar"
import { Debtorform } from "@/components/Debtorform"


const page = async () => {

  return (
    <div className="flex relative">
      <div ><Menusidebar /></div>
      <div className="gap-8 flex flex-col absolute-right top-9">
        <Searchbar />
        <Header />
        <Body />
         <div className="container mx-auto py-10">
      
      <Debtorform/>
    </div>
      </div>
    </div>
  )
}
export default page