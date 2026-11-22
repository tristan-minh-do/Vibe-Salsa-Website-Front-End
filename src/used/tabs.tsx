import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

type ItemProps = {
    title: string
}

export default function Tabs(props: ItemProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)

    const { title } = props

    return (
        <li className={"nav-item"} role={"presentation"}>
            <button className={"nav-link text-nowrap"} id={title + "-tab"} data-bs-toggle={"tab"} data-bs-target={"#" + title} type={"button"} role={"tab"} aria-controls={title} aria-selected={(title==="salsa" ? true : false)}>
                <img src={"/assets/img/vibe/icons/about/dance/" + (title === "cha-cha" ? "chacha" : title) + ".webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/" + (title === "cha-cha" ? "chacha" : title) + "-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                {title === "cha-cha" ? "Cha-Cha" : title.charAt(0).toUpperCase() + title.slice(1)}
            </button>
        </li>
    )
}