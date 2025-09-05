import BaseError from './baseError';

export default class NotAuthorization extends BaseError{
  constructor(name: string, statusCode = 401, description = 'No Authorization', isOperational = true){
    super(name, statusCode, isOperational, description)
  }
}