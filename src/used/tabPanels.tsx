import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

type TabPanelsProps = {
    title: string
    description: string
}

export default function TabPanels(props: TabPanelsProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)

    const { title,description } = props

    return (
        <div className={"tab-pane fade show" + (title==="salsa" ? " active" : "")} id={title} role={"tabpanel"} aria-labelledby={title+"-tab"}>
        <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
          <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
            <h3 className={"mb-lg-4"}>{title.charAt(0).toUpperCase() + title.slice(1)}</h3>
            <p>{description}</p>
          </div>
          <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
            <img src={"/assets/img/vibe/icons/about/dance/"+title+"-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
          </div>
        </div>
      </div>
    )
}