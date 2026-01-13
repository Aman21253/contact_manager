const Contact = require("../models/Contact");

// CREATE
exports.createContact = async (req, res, next) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const emailExists = await Contact.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const contact = await Contact.create({ name, email, phone });
        res.status(201).json(contact);
    } catch (error) {
        next(error);
    }
};

// READ ALL
exports.getContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error) {
        next(error);
    }
};

// READ ONE
exports.getContactById = async (req, res, next) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }
        res.json(contact);
    } catch (error) {
        next(error);
    }
};

// UPDATE
exports.updateContact = async (req, res, next) => {
    try {
        const updatedContact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedContact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.json(updatedContact);
    } catch (error) {
        next(error);
    }
};

// DELETE
exports.deleteContact = async (req, res, next) => {
    try {
        const deletedContact = await Contact.findByIdAndDelete(req.params.id);

        if (!deletedContact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.json({ message: "Contact deleted successfully" });
    } catch (error) {
        next(error);
    }
};