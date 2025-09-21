import { Contact } from "../models/Contact.js";

//get all contact
export const getAllContact = async (req, res) => {
  const userContact = await Contact.find();

  if (!userContact)
    return res.json({ message: "No Contact Exist", success: false });

  res.json({ message: "All Contact fetched", userContact });
};

export const newContact = async (req, res) => {
  const { name, email, phone, type } = req.body;

  if (name == "" || email == "" || phone == "" || type == "")
    return res.json({ message: "All feilds are required", success: false });

  const saveContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user:req.user
  });
  res.json({
    message: "contact saved successfully...",
    saveContact,
    success: true,
  });
};

//update contact by id

export const updateContactById = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;

  const updateContact = await Contact.findByIdAndUpdate(
    id,
    {
      name,
      email,
      phone,
      type,
    },
    { new: true }
  );

  if (!updateContact)
    return res.json({ message: "no contact exist", success: false });

  res.json({
    message: "Contact updated successfully",
    updateContact,
    success: true,
  });
};

//delete contact by id 

export const deleteContactById = async(req,res)=>{
  const id = req.params.id;

  const deleteContact = await Contact.findByIdAndDelete(id);

  if(!deleteContact) return res.json({message:'No Contact exist',success:false})

  res.json({message:'Contact deleted successfully...',deleteContact,success:true})
}


//get contact by id
export const getContactById = async (req, res) => {
  const id = req.params.id;

  const userContact = await Contact.findById(id);

  if (!userContact)
    return res.json({ message: "No Contact find", success: fasle });

  res.json({ message: "contact fetched", userContact, success: true });
};

// get contact by user id
export const getContactByUserId = async (req, res) => {
  const id = req.params.id;

  const userContact = await Contact.find({user:id});

  if (!userContact)
    return res.json({ message: "No Contact find", success: fasle });

  res.json({ message: "User specific contact fetched", userContact, success: true });
};