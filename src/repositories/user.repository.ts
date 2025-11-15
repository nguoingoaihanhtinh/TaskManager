import { User, UserCreationAttributes } from "@/models/user.model";
import { UserQueryParams } from "@/types/user.query-params";
import { NotFoundError } from "@/utils/errors";
import _ from "lodash";

export class UserRepository {
  public readonly fields = [
    "user_id",
    "email",
    "first_name",
    "last_name",
    "avatar",
    "role",
    "is_verified",
    "created_at",
    "updated_at",
  ];

  async findAll(input: UserQueryParams) {
    const page = _.get(input, "page", 1);
    const limit = _.get(input, "limit", 10);
    const offset = (page - 1) * limit;

    const where: any = {};
    if (input.user_id) where.user_id = input.user_id;
    if (input.email) where.email = input.email;
    if (input.first_name) where.first_name = input.first_name;
    if (input.last_name) where.last_name = input.last_name;
    if (input.role) where.role = input.role;

    const { rows: data, count } = await User.findAndCountAll({
      where,
      offset,
      limit,
      attributes: this.fields,
    });

    return {
      data,
      pagination: {
        page,
        limit,
        total: count,
        total_pages: Math.ceil(count / limit),
      },
    };
  }

  async findOne(input: UserQueryParams) {
    const where: any = {};
    if (input.user_id) where.user_id = input.user_id;
    if (input.email) where.email = input.email;

    const user = await User.findOne({
      where,
      attributes: this.fields,
    });

    return user;
  }

  async create(input: { userData: UserCreationAttributes }) {
    const user = await User.create(input.userData);
    return user;
  }

  async update(input: { userId: number; userData: Partial<UserCreationAttributes> }) {
    const [affectedCount, affectedRows] = await User.update(input.userData, {
      where: { user_id: input.userId },
      returning: true,
    });

    if (affectedCount === 0) {
      throw new NotFoundError({ message: `User with ID ${input.userId} not found` });
    }

    return affectedRows[0];
  }

  async delete(userId: number) {
    const user = await User.findOne({ where: { user_id: userId } });
    if (!user) {
      throw new NotFoundError({ message: `User with ID ${userId} not found` });
    }
    await user.destroy();
    return user;
  }
}

export default new UserRepository();
