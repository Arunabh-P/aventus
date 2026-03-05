import { usePageConfig } from "../hooks/usePageConfig";
import { Link } from "react-router-dom";

const Home = () => {
    const { sections } = usePageConfig();
    const banner = sections.find((section) => section.type === "banner");

    return (
        <div>
            {banner && (
                <div className="text-center">
                    <h1 className="text-5xl  mb-4 ">
                        {banner.headline}
                    </h1>

                    <p className="text-lg text-gray-600 mb-5">
                        {banner.subheadline}
                    </p>

                    {banner.button && (
                        <Link
                            to={banner.button.path}
                            className="px-5 py-3 bg-(--color-primary) text-black rounded-lg font-semibold inline-block"
                        >
                            {banner.button.label}
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;