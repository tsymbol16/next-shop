import Description from "../Componets/Description";
import descriptionData from "../Componets/DescriptionData2";



export default function CoursesPage() {
    return (
        <>
            <h1>Courses</h1>
            <Description {...descriptionData}/>
        </>
    )
}