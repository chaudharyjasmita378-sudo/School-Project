import CreateForm from "../principal/CreateForm"

export default function CreateUsers() {
  return (
    <>
     <CreateForm
                heading="Create  Profile"
                namePlaceholder="Enter name....."
                emailPlaceholder="Enter email......"
                passwordPlaceholder="Enter password......" 
                //  imagePlaceholder="Upload student's image"
              />
    </>
  )
}
