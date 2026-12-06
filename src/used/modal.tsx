import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { useCart } from '../hooks/cartContext.ts'
import $ from "jquery";
import toast from 'react-hot-toast'

type ModalProps = {
    id: string
    title: string
    body: string
    header: string
    value: string
    price: number
    image: string
}

export default function Modal(props: ModalProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)

    const { id, title, body, header, value, price, image } = props
    const { items, addItems } = useCart()

    function handleSubmit(event: any) {
        event.preventDefault()

        const amount = Number($(event.target).find("#quantityInput").val())
        const ticketId = Number(id)
        const day = $(event.target).find("#chooseDay").val()

        if (amount > 0) {
            if (!title.includes("Super") && !title.includes("Flex")) {
                if (day === "Tuesday") {
                    addItems(ticketId, amount)
                } else if (day === "Thursday") {
                    addItems((ticketId + 0.5), amount)
                } else {
                    toast.error("Choose what day for this package")
                }
            } else {
                addItems(ticketId,amount)
            }
        } else {
            toast.error("Enter quantity of more than 0")
            console.log(items)
        }
    }

    return (
        <div className="modal fade" id={id} tabIndex={-1} role="dialog">
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{title}</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <div className="card shadow-sm border-0 overflow-hidden bg-none">
                            <div className="row g-0">
                                <div className="col-sm-4 bg-repeat-0 bg-size-cover" style={{ backgroundImage: "url(/assets/img/vibe/tickets/" + image + "-alt.webp)", minHeight: "12rem" }}></div>
                                <div className="col-sm-8">
                                    <div className="card-body">
                                        <div>
                                            <h5 className="card-title mb-0">{header}</h5>
                                            <p className="fs-md text-primary fw-bold">${price}</p>
                                        </div>
                                        <p className="card-text fs-sm">{body}</p>
                                        <p className="card-text fs-xs text-muted">Value: {value}</p>
                                        <div className="d-flex">
                                            <form className="d-lg-flex gap-2 align-items-center justify-content-between w-100" onSubmit={handleSubmit}>
                                                <div className="d-flex w-75 gap-2 align-items-center">
                                                    {title.includes("Super") || title.includes("Flex") ? null :
                                                        <select className="form-select w-75" id="chooseDay" defaultValue="" name="chooseDay" aria-label="Day">
                                                            <option value="" disabled>Day</option>
                                                            <option value="Tuesday">Tuesday</option>
                                                            <option value="Thursday">Thursday</option>
                                                        </select>}
                                                    <input type="number" className="form-control" id="quantityInput" placeholder="Quantity"></input>
                                                </div>
                                                <button className="btn btn-primary mt-3 mt-lg-0" type="submit" data-bs-dismiss="modal">Add to cart</button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}