"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Braces,
  FileCode,
  Link as LinkIcon,
  KeyRound,
  FileText,
  QrCode,
  Fingerprint,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const iconMap: Record<string, React.ElementType> = {
  "JSON Formatter": Braces,
  "Base64 Encoder": FileCode,
  "URL Encoder / Decoder": LinkIcon,
  "API Request Tester": Braces,
  "Markdown Editor": FileText,
  "Word Counter": FileText,
  "Password Generator": KeyRound,
  "Lorem Ipsum": FileText,
  "QR Code Generator": QrCode,
  "UUID Generator": Fingerprint,
}

const sidebarItems = [
  {
    label: "Format & Convert",
    items: [
      { title: "JSON Formatter", href: "/tools/json" },
      { title: "Base64 Encoder", href: "/tools/base64" },
      { title: "URL Encoder / Decoder", href: "/tools/url-encoder" },
    ],
  },
  {
    label: "Text & Markdown",
    items: [
      { title: "Markdown Editor", href: "/tools/markdown" },
      { title: "Word Counter", href: "/tools/word-counter" },
    ],
  },
  {
    label: "Generate",
    items: [
      { title: "Password Generator", href: "/tools/password-generator" },
      { title: "Lorem Ipsum", href: "/tools/lorem-ipsum" },
      { title: "QR Code Generator", href: "/tools/qr-code" },
      { title: "UUID Generator", href: "/tools/uuid" },
    ],
  },
  {
    label: "API & Network",
    items: [
      { title: "API Request Tester", href: "/tools/api-tester" },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  return (
    <Sidebar className="bg-[#f5f0e8] border-r-2 border-black">
      <div className="px-4 py-4 border-b-2 border-black bg-white">
        <h2 className="font-bold text-base uppercase tracking-wide text-gray-900">Tools</h2>
        <p className="text-[11px] text-gray-500">Utility apps</p>
      </div>
      <SidebarContent>
        {sidebarItems.map((group) => (
          <Collapsible key={group.label} open={openGroup === group.label} onOpenChange={() => setOpenGroup(openGroup === group.label ? null : group.label)} className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className="flex w-full items-center justify-between cursor-pointer font-bold text-sm uppercase tracking-wide text-gray-800 bg-white border-2 border-black px-3 py-2 rounded-lg mb-1" style={{ boxShadow: '2px 2px 0px 0px #000000' }}>
                  <span>{group.label}</span>
                  <ChevronDown className="size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => {
                      const isActive = pathname === item.href
                      const Icon = iconMap[item.title]
                      return (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild isActive={isActive} size="lg">
                            <Link
                              href={item.href}
                              className={`border-2 border-black font-bold text-sm ${
                                isActive
                                  ? "!bg-[#3b82f6] !text-white hover:!bg-[#3b82f6] hover:!text-white"
                                  : "bg-white text-gray-900 hover:!bg-white hover:!text-gray-900"
                              }`}
                              style={{ boxShadow: '2px 2px 0px 0px #000000' }}
                            >
                              {Icon && <Icon className="size-4 shrink-0" />}
                              <span className="font-bold">{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
