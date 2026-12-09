/* eslint-disable import/extensions, import/no-absolute-path */
import { SQSHandler } from "aws-lambda";
import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { createDDbDocClient } from "../shared/db";


const ddbDocClient = createDDbDocClient();
export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

    for (const record of event.Records) {
    const recordBody = JSON.parse(record.body);
    const orderPlaced = JSON.parse(recordBody.Message);


    await ddbDocClient.send(
      new UpdateCommand({
        TableName: process.env.TABLE_NAME,
        Key: {
          id: orderPlaced.eventId,
        },
        UpdateExpression: "ADD ticketsSold :quantity",
        ExpressionAttributeValues: {
          ":quantity": orderPlaced.quantity,
        },
      })
    );


  }


};
