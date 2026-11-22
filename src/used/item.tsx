import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

type ItemProps = {
    title: string
    price: number
    value: string
    expires: string
}

export default function Item(props: ItemProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)

    const { title,price,value,expires } = props

    return (
        <div className={"swiper-slide py-3"}>
            <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "220px" }}>
                <div className={"card-body pb-0"}>
                    <h3 className={"h6"}>
                        <div>{title} - ${price}</div>
                    </h3>
                    <p className={"mb-0 fs-xs"}>Value: {value}</p>
                    <p className={"mb-0 fs-xs"}><strong><em>({expires})</em></strong></p>
                </div>
                <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                    <a href={"/checkout"} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}
                        style={{ transition: "transform 180ms ease" }}
                        onMouseEnter={(event) => { event.currentTarget.style.transform = "scale(1.1)" }}
                        onMouseLeave={(event) => { event.currentTarget.style.transform = "scale(1.0)" }}>
                            <i className={"bx bx-cart fs-lg text-dark me-1"} data-bs-dismiss="modal" ></i>
                            <span className={"fs-sm text-dark"} data-bs-dismiss="modal" >Add to cart</span>
                        </div>
                    </a>
                </div>
            </article>
        </div>
    )
}