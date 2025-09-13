import { AiFillHome } from "react-icons/ai";
import { FaImage } from "react-icons/fa";
import { FaFolderClosed } from "react-icons/fa6";
import { HiMiniPaintBrush } from "react-icons/hi2";
import { IoVideocam } from "react-icons/io5";

export const NAV_LINKS = [
  { name: "Home", href: "/", icon: AiFillHome },
  { name: "Gallery", href: "/gallery", icon: FaImage },
  { name: "Videos", href: "/videos", icon: IoVideocam },
  { name: "Collection", href: "/collection", icon: HiMiniPaintBrush },
  { name: "Folder", href: "/folder", icon: FaFolderClosed },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
