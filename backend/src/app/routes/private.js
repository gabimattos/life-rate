import express from 'express';
import { PrismaClient} from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

const bookController = new BookController();
const movieController = new MovieController();
const serieController = new SerieController();
const restautantController = new RestaurantController();

router.get('/all-books', bookController.getAllBooks);
router.get('/all-movies', movieController.getAllMovies);
router.get('/all-series', serieController.getAllSeries);
router.get('/all-restaurants', restautantController.getAllRestaurants);


export default router;