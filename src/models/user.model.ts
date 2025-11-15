import { DataTypes, Model, Optional, Sequelize } from "sequelize";

export interface UserAttributes {
  user_id: number;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  avatar?: string | null;
  is_verified?: boolean;
  role: string;
  created_at?: Date;
  updated_at?: Date;
}

export type UserCreationAttributes = Optional<
  UserAttributes,
  "user_id" | "avatar" | "is_verified" | "created_at" | "updated_at"
>;

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public user_id!: number;
  public email!: string;
  public first_name!: string;
  public last_name!: string;
  public password!: string;
  public avatar?: string | null;
  public is_verified?: boolean;
  public role!: string;
  public created_at?: Date;
  public updated_at?: Date;
}

export function initUserModel(sequelize: Sequelize) {
  User.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      avatar: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "user",
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: "users",
      modelName: "User",
      timestamps: false,
      underscored: true,
    }
  );
}
