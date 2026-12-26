const { NotificationTicket } = require('../models/index');
const { Op } = require('sequelize');
class TicketRepository {
    async getAll() {
        const tickets = await NotificationTicket.findAll();
        return tickets;
    }

    async create(data) {
        const ticket = await NotificationTicket.create(data);
        return ticket;
    }
    async get(filter) 
    {
        try {
            const tickets = await NotificationTicket.findAll({
                where: {
                    status: filter.status,
                    notificationTime: {
                        [Op.lte]: new Date()
                    }
                }
            });

            return tickets;
        } catch (error) {
            throw error;
        }
    }
    async update(ticketId, data) {
    try {
        const ticket = await NotificationTicket.findByPk(ticketId);

        if (!ticket) {
            throw new Error(`Notification ticket ${ticketId} not found`);
        }

        await ticket.update(data);

        return ticket;

    } catch (error) {
        throw error;
    }
}
}

module.exports = TicketRepository;