import { DiStreamline } from "react-icons/di";
import { FaBattleNet } from "react-icons/fa";
import { HiArchiveBox, HiBanknotes } from "react-icons/hi2";
import { IoVideocam, IoImage, IoSettings } from "react-icons/io5";
import {
  LuPalette,
  LuFileDigit,
} from "react-icons/lu";
import { SiStreamlabs } from "react-icons/si";

export const GENERATE_CARDS = [
  {
    id: "Image",
    title: "Image",
    description: "Dummy Text",
    icon: <IoImage className="w-5 h-5" />,
    available: false,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "Video",
    title: "Video",
    description: "Dummy Text",
    icon: <IoVideocam className="w-5 h-5" />,
    available: true,
    color: "from-purple-500 to-indigo-500",
  },
  {
    id: "Real time",
    title: "Realtime",
    description: "Dummy Text",
    icon: <SiStreamlabs className="w-5 h-5" />,
    available: true,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "Enhancer",
    title: "Enhancer",
    description: "Dummy Text",
    icon: <FaBattleNet className="w-5 h-5" />,
    available: false,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "edit",
    title: "Edit",
    description: "Dummy Text",
    icon: <LuFileDigit className="w-5 h-5" />,
    available: true,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "video lipsynch",
    title: "video lipsynch",
    description: "Dummy Text",
    icon: <DiStreamline className="w-5 h-5" />,
    available: true,
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "Motion Transfer",
    title: "Motion Transfer",
    description: "Dummy Text",
    icon: <HiArchiveBox className="w-5 h-5" />,
    available: false,
    color: "from-black to-orange-500",
  },
  {
    id: "Train",
    title: "Train",
    description: "Dummy Text",
    icon: <HiBanknotes className="w-5 h-5" />,
    available: false,
    color: "from-blue-500 to-orange-500",
  },
  {
    id: "Theme settings",
    title: "Theme Settings",
    description: "Dummy Text",
    icon: <IoSettings className="w-5 h-5" />,
    available: false,
    color: "from-gray-500 to-orange-500",
  },
  {
    id: "something",
    title: "something",
    description: "Dummy Text",
    icon: <LuPalette className="w-5 h-5" />,
    available: true,
    color: "from-pink-500 to-orange-500",
  },
] as const;

export type GenerateCard = (typeof GENERATE_CARDS)[number];
