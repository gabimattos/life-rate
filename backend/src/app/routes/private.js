import express from 'express';
import { BookController } from '../controller/book.controller.js';
import { MovieController } from '../controller/movie.controller.js';
import { SerieController } from '../controller/serie.controller.js';
import { RestaurantController } from '../controller/restaurant.controller.js';


const router = express.Router();

const bookController = new BookController();
const movieController = new MovieController();
const serieController = new SerieController();
const restaurantController = new RestaurantController();

router.post('/create-book', (req, res) => bookController.create(req, res));
router.post('/create-movie', (req, res) => movieController.create(req, res));
router.post('/create-serie', (req, res) => serieController.create(req, res));
router.post('/create-restaurant', (req, res) => restaurantController.create(req, res));

router.get('/all-books', (req, res) => bookController.getAll(req, res));
router.get('/all-movies', (req, res) => movieController.getAll(req, res));
router.get('/all-series', (req, res) => serieController.getAll(req, res));
router.get('/all-restaurants', (req, res) => restaurantController.getAll(req, res));

router.get('/book-by-id', (req, res) => bookController.getById(req, res));
router.get('/movie-by-id', (req, res) => movieController.getById(req, res));
router.get('/serie-by-id', (req, res) => serieController.getById(req, res));
router.get('/restaurant-by-id', (req, res) => restaurantController.getById(req, res));



export default router;