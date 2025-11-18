import React from 'react'
import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from './ui/sidebar'
import { Tooltip,TooltipContent,TooltipProvider,TooltipTrigger } from './ui/tooltip'
import { ChevronRight,ChevronLeft } from 'lucide-react'
// Menu items.
const items = [
  // user: {
  //   name: "shadcn",
  //   email: "m@example.com",
  //   avatar: "/avatars/shadcn.jpg",
  // },
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Borrowers",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]
const Menusidebar = () => {
  // const [issidebarexpanded, setissiderbarexpanded] = useState(true)
  return (
    <div>
    <SidebarProvider>
      <div className='relative'>
        <Sidebar collapsible='icon'>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <SidebarTrigger className='absolute top-1/2 right-0 translate-x-full translate-y-1/2 bg-white border rounded-full shadow-md p-2 hover:bg-gray-100 transition-all'/>
      </div>
    </SidebarProvider>
    </div>
  )
}

export default Menusidebar




