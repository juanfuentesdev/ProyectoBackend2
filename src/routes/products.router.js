import { Router } from 'express';
import { ProductDAO } from '../dao/Product.dao.js';

const router = Router();

const productDAO = new ProductDAO();

router.get('/', async (req, res) => {
    try {
        const { limit, page, sort, query } = req.query;
        const result = await productDAO.getAll({ limit, page, sort, query });


        const baseURL = `${req.protocol}://${req.get('host')}${req.originalUrl.split('?')[0]}`;
        const prevLink = result.hasPrevPage ? `${baseURL}?page=${result.prevPage}&limit=${result.limit}` : null;
        const nextLink = result.hasNextPage ? `${baseURL}?page=${result.nextPage}&limit=${result.limit}` : null;

        res.json({
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink,
            nextLink
        });
    } catch (error) {
        res.status(500).json({ status: 'error', error: error.message });
    }
});


router.get('/:pid', async (req, res) => {
    const product = await productDAO.getById(req.params.pid);
    res.json(product);
});

router.post('/', async (req, res) => {
    try {
        const productData = req.body;
        const newProduct = await productDAO.create(productData);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ status: 'error', error: error.message });
    }
});


export default router;