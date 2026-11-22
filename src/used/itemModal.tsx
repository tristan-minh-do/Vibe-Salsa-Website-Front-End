import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import Item from './item'

type ItemModalProps = {
    title: string
    id: string
    title1: string
    price1: number
    value1: string
    expires1: string
    title2: string
    price2: number
    value2: string
    expires2: string
    title3: string
    price3: number
    value3: string
    expires3: string
}

export default function ItemModal(props: ItemModalProps): JSX.Element {
    const rootRef = useRef<HTMLDivElement>(null)
    useThemeEffects(rootRef)

    const { title, id, title1, price1, value1, expires1, title2, price2, value2, expires2, title3, price3, value3, expires3 } = props

    return (
        <div className="modal fade" id={id} tabIndex={-1} role="dialog" aria-labelledby={id + "Label"} aria-hidden="true">
            <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id={id + "Label"}>{title}</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">

                        <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#salsa-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
                            <div className={"swiper-wrapper"}>

                                <Item title={title1} price={price1} value={value1} expires={expires1} />
                                <Item title={title2} price={price2} value={value2} expires={expires2} />
                                <Item title={title3} price={price3} value={value3} expires={expires3} />

                            </div>
                            <div id="salsa-swiper-pagination" className={"swiper-pagination position-relative pt-2 mt-3"}></div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}