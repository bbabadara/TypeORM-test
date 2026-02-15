import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { User } from "../entity/user"

const userRepository = AppDataSource.getRepository(User)

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = userRepository.create(req.body)
    const result = await userRepository.save(user)
    res.status(201).json(result)
  } catch (error) {
    res.status(500).json(error)
  }
}

export const getUsers = async (_: Request, res: Response) => {
  const users = await userRepository.find()
  res.json(users)
}
