import { mockProducts } from '../config/mockData';
import { usePageConfig } from '../hooks/usePageConfig';

const Products = () => {
    const { sections } = usePageConfig();
    const title = sections.find((section) => section.type === "title");
    return (
        <div>
            {title && (
                <div className="text-center">
                    <h1 className="text-5xl  mb-4 ">
                        {title.headline}
                    </h1>
                </div>
            )}
            <div className="grid grid-cols-3 gap-5">
                {mockProducts.map((item) => (
                    <div className="border rounded-2xl p-5 h-full flex flex-col" key={item.id}>
                        <h2 className="text-xl font-medium mb-2">{item.name}</h2>
                        <p className="flex-grow">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Products