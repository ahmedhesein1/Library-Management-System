import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { CreateBookUseCase } from './create-book.use-case';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';
import { Book } from '../../domain/entities/book.entity';
import { CreateBookDto } from '../dtos/create-book.dto';

describe('CreateBookUseCase', () => {
  let useCase: CreateBookUseCase;
  let bookRepository: jest.Mocked<Pick<IBookRepository, 'create'>>;

  const validDto: CreateBookDto = {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    available_quantity: 5,
    shelf_location: 'A-101',
  };

  const mockCreatedBook: Book = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    title: validDto.title,
    author: validDto.author,
    isbn: validDto.isbn,
    available_quantity: validDto.available_quantity,
    shelf_location: validDto.shelf_location,
    created_at: new Date(),
    updated_at: new Date(),
  };

  beforeEach(async () => {
    const createMock = jest.fn();
    const mockRepo = {
      create: createMock,
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateBookUseCase,
        {
          provide: IBookRepository,
          useValue: mockRepo,
        },
      ],
    }).compile();

    useCase = module.get(CreateBookUseCase);
    bookRepository = module.get(IBookRepository) as typeof mockRepo;
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  describe('execute', () => {
    it('should create a book and return it when repository succeeds', async () => {
      (bookRepository.create as jest.Mock).mockResolvedValue(mockCreatedBook);

      const result = await useCase.execute(validDto);

      expect(result).toEqual(mockCreatedBook);
      expect(bookRepository.create).toHaveBeenCalledTimes(1);
      const callArg = (bookRepository.create as jest.Mock).mock.calls[0][0];
      expect(callArg).toBeInstanceOf(Book);
      expect(callArg.title).toBe(validDto.title);
      expect(callArg.author).toBe(validDto.author);
      expect(callArg.isbn).toBe(validDto.isbn);
      expect(callArg.available_quantity).toBe(validDto.available_quantity);
      expect(callArg.shelf_location).toBe(validDto.shelf_location);
    });

    it('should throw ConflictException on duplicate key (PostgreSQL 23505)', async () => {
      const driverError = { code: '23505' };
      const queryFailedError = new QueryFailedError(
        'query' as any,
        [] as any,
        driverError as any,
      );

      (bookRepository.create as jest.Mock).mockRejectedValue(queryFailedError);

      await expect(useCase.execute(validDto)).rejects.toThrow(ConflictException);
      await expect(useCase.execute(validDto)).rejects.toThrow(
        'A book with the same ISBN or title/author already exists',
      );
    });

    it('should rethrow non-duplicate errors', async () => {
      const otherError = new Error('Database connection failed');
      (bookRepository.create as jest.Mock).mockRejectedValue(otherError);

      await expect(useCase.execute(validDto)).rejects.toThrow(
        'Database connection failed',
      );
    });

    it('should rethrow QueryFailedError when driverError code is not 23505', async () => {
      const driverError = { code: '23503' };
      const queryFailedError = new QueryFailedError(
        'query' as any,
        [] as any,
        driverError as any,
      );
      (bookRepository.create as jest.Mock).mockRejectedValue(queryFailedError);

      await expect(useCase.execute(validDto)).rejects.toThrow(QueryFailedError);
    });
  });
});
