import { useState, useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { useCart } from '../hooks/cartContext.ts'
import packageOptions from './packages.tsx'
import { useNavigate } from 'react-router-dom'

type ItemProps = {
    title: string
    price: number
    value: string
    expires: string
}

const PACKAGE = packageOptions

export default function Item(props: ItemProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)
    const navigate = useNavigate()

    const { title, price, value, expires } = props
    const { addItems } = useCart()
    const [ dayChosen, setDayChosen ] = useState("Tuesday")

    function addItemToCart() {
        const itemFound = PACKAGE.find((item) => item.name === title)
        if (!itemFound) return
        if (dayChosen === "Thursday") {
            addItems(itemFound.no + 0.5,1);
        } else if (dayChosen === "Tuesday") {
            addItems(itemFound.no, 1);
        }
        navigate("/checkout")
    }

    return (
        <div className={"swiper-slide py-3"}>
            <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "minHeight": "275px" }}>
                <div className={"card-body pb-0"}>
                    <h3 className={"h6"}>
                        <div>{title} - ${price}</div>
                    </h3>
                    <p className={"mb-0 fs-xs"}>Value: {value}</p>
                    <p className={"mb-0 fs-xs"}><strong><em>({expires})</em></strong></p>
                    {!title.includes("Super") && !title.includes("Flex") ? 
                    (<select className="form-select w-100 w-lg-50 py-1 px-2 mt-4 ms-n1"name="chooseDay" aria-label="Day" value={dayChosen} onChange={(event) => setDayChosen(event.currentTarget.value)}>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Thursday">Thursday</option>
                    </select>) : null}
                </div>

                <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                    <a href={""} className={"text-decoration-none"} data-bs-dismiss="modal" onClick={addItemToCart}>
                        <div className={"d-flex align-items-center me-3"}
                            style={{ transition: "transform 180ms ease" }}
                            onMouseEnter={(event) => { event.currentTarget.style.transform = "scale(1.1)" }}
                            onMouseLeave={(event) => { event.currentTarget.style.transform = "scale(1.0)" }}>
                            <i className={"bx bx-cart fs-lg text-dark me-1"} data-bs-dismiss="modal" ></i>
                            <span className={"fs-sm text-dark"} >Add to cart</span>
                        </div>
                    </a>
                </div>
            </article>
        </div>
    )
}