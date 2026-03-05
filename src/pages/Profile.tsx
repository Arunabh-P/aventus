import { mockUserProfile } from "../config/mockData";
import { usePageConfig } from "../hooks/usePageConfig";

const Profile = () => {
    const { sections } = usePageConfig();
    const title = sections.find((section) => section.type === "title");
    return (
        <div>
            {title && (
                <div className="text-center">
                    <h1 className="text-5xl  mb-8 ">
                        {title.headline}
                    </h1>
                </div>
            )}
            <div >
                <h2 className="text-xl mb-2">{mockUserProfile.name}</h2>
                <h2 className="mb-1">Location : {mockUserProfile.location}</h2>
                <h2>{mockUserProfile.about}</h2>
            </div>
        </div>
    )
}

export default Profile