import AWS from 'aws-sdk'

export const bucketUpload = async (fileName: string, jsonString: string, bucket: string) => {
  try {
    const payload = {
      Bucket: bucket,
      Key: `${fileName}.json`,
      Body: jsonString,
      ContentType: 'application/json'
    }

    AWS.config.update({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION
    })

    const s3 = new AWS.S3()
    try {
      const uploadPromise = s3.upload(payload).promise()
      const data = await uploadPromise

      console.log({
        message: 'File uploaded successfully',
        data: {
          fileUrl: data.Location
        }
      })
    } catch (error) {
      if (error.code === 'NetworkingError') {
        throw {
          error: error.code,
          message: `Network error occurred: ${error.message}`
        }
      } else if (error.code === 'NoSuchBucket' || error.code === 'NoSuchKey') {
        throw {
          error: error.code,
          message: `S3 bucket or key does not exist: ${error.message}`
        }
      } else {
        throw {
          error: error.code,
          message: `Error uploading to S3: ${error.message}`
        }
      }
    }
  } catch (error) {
    console.error(error)
    throw new Error(error.message)
  }
}

export const bucketRead = async (fileName: string, bucket: string) => {
  try {
    const payload = {
      Bucket: bucket,
      Key: `${fileName}.json`
    }

    AWS.config.update({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION
    })

    const s3 = new AWS.S3()
    try {
      const readPromise = s3.getObject(payload).promise()
      const data = await readPromise
      return data.Body.toLocaleString()
    } catch (error) {
      if (error.code === 'NetworkingError') {
        throw {
          error: error.code,
          message: `Network error occurred: ${error.message}`
        }
      } else if (error.code === 'NoSuchBucket' || error.code === 'NoSuchKey') {
        throw {
          error: error.code,
          message: `S3 bucket or key does not exist: ${error.message}`
        }
      } else {
        throw {
          error: error.code,
          message: `Error uploading to S3: ${error.message}`
        }
      }
    }
  } catch (error) {
    console.error(error)
    throw new Error(error.message)
  }
}

export const bucketDelete = async (fileName: string, bucket: string) => {
  try {
    const payload = {
      Bucket: bucket,
      Key: `${fileName}.json`
    }

    AWS.config.update({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION
    })

    const s3 = new AWS.S3()
    try {
      const deletePromise = s3.deleteObject(payload).promise()
      const data = await deletePromise
    } catch (error) {
      if (error.code === 'NetworkingError') {
        throw {
          error: error.code,
          message: `Network error occurred: ${error.message}`
        }
      } else if (error.code === 'NoSuchBucket' || error.code === 'NoSuchKey') {
        throw {
          error: error.code,
          message: `S3 bucket or key does not exist: ${error.message}`
        }
      } else {
        throw {
          error: error.code,
          message: `Error uploading to S3: ${error.message}`
        }
      }
    }
  } catch (error) {
    console.error(error)
    throw new Error(error.message)
  }
}
