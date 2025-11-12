import { Router } from 'express';
import { CartDAO } from '../dao/Cart.dao.js';

const router = Router();
const cartDAO = new CartDAO();


router.post('/', async (req, res) => {
    try {
        const newCart = await cartDAO.create();
        res.status(201).json(newCart);
    } catch (error) {
        res.status(500).json({ status: 'error', error: error.message });
    }
});


router.post('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const updatedCart = await cartDAO.addProduct(cid, pid);
        res.json(updatedCart);
    } catch (error) {
        res.status(500).json({ status: 'error', error: error.message });
    }
});

router.get('/:cid', async (req, res) => {
    const cart = await cartDAO.getById(req.params.cid);
    res.json(cart);
});

router.put('/:cid', async (req, res) => {
    const { products } = req.body;
    const updatedCart = await cartDAO.updateProducts(req.params.cid, products);
    res.json(updatedCart);
});

router.put('/:cid/products/:pid', async (req, res) => {
    const { quantity } = req.body;
    const updatedCart = await cartDAO.updateProductQuantity(req.params.cid, req.params.pid, quantity);
    res.json(updatedCart);
});

router.delete('/:cid/products/:pid', async (req, res) => {
    const updatedCart = await cartDAO.removeProduct(req.params.cid, req.params.pid);
    res.json(updatedCart);
});

router.delete('/:cid', async (req, res) => {
    const clearedCart = await cartDAO.clear(req.params.cid);
    res.json(clearedCart);
});

export default router;