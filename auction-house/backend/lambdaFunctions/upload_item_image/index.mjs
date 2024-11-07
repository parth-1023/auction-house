import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';

const s3 = new S3Client();

export const handler = async (event) => {
    try {
        const { imageBase64 } = JSON.parse(event.body);

        const bucketName = 'auction-house-abey';
        const uniqueFileName = `${uuidv4()}.jpeg`;  // Generate a unique file name
        const buffer = Buffer.from(imageBase64, 'base64');

        const params = {
            Bucket: bucketName,
            Key: `item_images/${uniqueFileName}`,  // Path within the bucket with a unique file name
            Body: buffer,
            ContentEncoding: 'base64',  // Required for base64 encoding
            ContentType: 'image/jpeg'   // Adjust MIME type as needed
        };

        // Upload to S3
        const command = new PutObjectCommand(params);
        await s3.send(command);

        const imageUrl = `https://${bucketName}.s3.amazonaws.com/item_images/${uniqueFileName}`;

        return {
            statusCode: 200,
            body: JSON.stringify({ imageUrl }),
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Credentials": true,
            }
        };
    } catch (error) {
        console.error('Error uploading image:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to upload image" }),
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Credentials": true,
            }
        };
    }
};
