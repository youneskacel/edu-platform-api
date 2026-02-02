/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  DeepPartial,
  DeleteResult,
  EntityManager,
  EntityTarget,
  FindOneOptions,
  FindOptionsRelations,
  FindOptionsWhere,
  Repository,
  UpdateResult,
} from "typeorm";

export class BaseService<T> {
  protected entity: EntityTarget<T>;
  // eslint-disable-next-line @typescript-eslint/member-ordering
  public repository: Repository<T>;

  constructor(entity: EntityTarget<T>, repository: Repository<T>) {
    this.entity = entity;
    this.repository = repository;
  }

  public async create(data: DeepPartial<T>, entityManager?: EntityManager): Promise<T> {
    const repository = this.getRepository(entityManager);
    return repository.save(data);
  }

  public async findOne(filters: FindOneOptions<T>, entityManager?: EntityManager): Promise<T> {
    const repository = this.getRepository(entityManager);
    return repository.findOne(filters);
  }

  public async find(
    filters: FindOptionsWhere<T>,
    relations?: FindOptionsRelations<T>,
    entityManager?: EntityManager
  ): Promise<T[]> {
    const repository = this.getRepository(entityManager);
    return repository.find({ where: filters, relations });
  }

  public async update(
    id: string | string[] | FindOptionsWhere<T>,
    data: DeepPartial<any>,
    entityManager?: EntityManager
  ): Promise<UpdateResult> {
    const repository = this.getRepository(entityManager);
    return repository.update(id, data);
  }

  public async remove(id: string, entityManager?: EntityManager): Promise<DeleteResult> {
    const repository = this.getRepository(entityManager);
    return repository.delete(id);
  }

  public async findOneByAirtableRecordId(recordId: string, entityManager?: EntityManager): Promise<T> {
    return this.getRepository(entityManager)
      .createQueryBuilder()
      .where(`"airtableIds" ? :recordId`, { recordId })
      .getOne();
  }

  protected getRepository(entityManager?: EntityManager): Repository<T> {
    return entityManager ? entityManager.getRepository(this.entity) : this.repository;
  }
}
