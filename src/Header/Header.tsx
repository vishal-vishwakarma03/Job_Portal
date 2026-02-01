import { Avatar, Indicator } from "@mantine/core"
import { IconAnchor, IconAsset, IconBell, IconSettings } from "@tabler/icons-react"
import { NavLinks } from "./NavLinks"

export const Header = () => {
    return <div className="w-full bg-black h-20 text-white px-6 flex justify-between items-center">
        <div className="flex gap-1 items-center text-bright-sun-500">
            <IconAnchor className="h-8 w-8" stroke={2.5} /> 
            <div className="text-2xl font-bold">
                Jobhook
            </div>
        </div>
        <NavLinks />
        <div className="flex gap-3 items-center">
            <div className="flex items-center gap-2">
                <div>Marshal</div>
                <Avatar src="avatar.png" alt="its me"/>
            </div>
            <Indicator color="red" size={9} processing>
                <IconBell />
            </Indicator>
            <div className="bg-mine-shaft-900 p-1.5 rounded-full">
                <IconSettings />
            </div>
        </div>
    </div>
}
