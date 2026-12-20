
import { NavLink } from "react-router-dom"
import Button from "../ui/Button"

import logoImg from "../../assets/images/reciper.svg"
import { RiHome4Line, RiRestaurant2Line, RiPokerHeartsFill, RiSunLine } from "@remixicon/react"

export function Brand() {
    return (
        <div className="brand">
            <img src={logoImg} alt="Reciper42 Logo" className="logo" />
            <h2 className="title">
                Reciper
                <span className="highlight">42</span>
            </h2>
            <p className="description">Your personal recipe manager</p>
        </div>
    )
}

export function NavBar() {
    return (
        <nav className="navBar">
            <NavLink to="/"
                className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'}>
                <RiHome4Line />
                Home
            </NavLink>
            <NavLink to="/recipes"
                className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'}>
                <RiRestaurant2Line />
                Recipes
            </NavLink>
            <NavLink to="/favorites"
                className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'}>
                <RiPokerHeartsFill />
                Favorites
            </NavLink>
        </nav>
    )
}

export function Actions() {
    return (
        <div className="actions">
            <Button>
                <RiSunLine className="icon" />
            </Button>
        </div>
    )
}

export default function Header() {
    return (
        <header className="header">
            <Brand />
            <NavBar />
            <Actions />
        </header>
    )
}
