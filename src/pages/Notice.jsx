import React from "react";
import Layout from "../layout/Layout";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";

const notifications = [
  {
    id: 1,
    type: "Joined New User",
    message: "New Registration: Finibus Bonorum et Malorum",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
    user: "Allen Deu",
    time: "24 Nov 2018 at 9:30 AM",
    color: "bg-green-500",
  },
  {
    id: 2,
    type: "Message",
    message: "Darren Smith sent new message",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
    user: "Darren",
    time: "24 Nov 2018 at 9:30 AM",
    color: "bg-yellow-500",
  },
  {
    id: 3,
    type: "Comment",
    message: "Arin Ganshiram Commented on post",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
    user: "Arin Ganshiram",
    time: "24 Nov 2018 at 9:30 AM",
    color: "bg-purple-500",
  },
  {
    id: 4,
    type: "Connect",
    message: "Juliet Den Connect Allen Depk",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
    user: "Juliet Den",
    time: "24 Nov 2018 at 9:30 AM",
    color: "bg-blue-500",
  },
];

const NotificationItem = ({
  type,
  message,
  description,
  user,
  time,
  color,
}) => {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  return (
    <>
      <div
        onClick={handleOpen}
        className="flex items-start justify-between border-b border-gray-200 py-4 px-4 cursor-pointer"
      >
        <div className="flex items-start">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${color}`}
          >
            <span className="text-xs font-bold">{type[0]}</span>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-semibold">{message}</h3>
            <p className="text-xs text-gray-500">{description}</p>
            <span className="text-xs text-red-500 font-semibold">{user}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">{time}</p>
        </div>
      </div>
      <Dialog
        open={open}
        handler={handleOpen}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      >
        <DialogHeader>Its a simple dialog.</DialogHeader>
        <DialogBody>
          The key to more success is to have a lot of pillows. Put it this way,
          it took me twenty five years to get these plants, twenty five years of
          blood sweat and tears, and I&apos;m never giving up, I&apos;m just
          getting started. I&apos;m up to something. Fan luv.
        </DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>Cancel</span>
          </Button>
          <Button variant="gradient" color="green" onClick={handleOpen}>
            <span>Confirm</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
};

function Notice() {
  const [open, setOpen] = React.useState(0);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <Layout>
      <div className="">
        <section
          className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
          style={{
            backgroundImage: 'url("/assets/img/banners/notice.jpg")',
          }}
        ></section>

        <div className="mb-[200px] container">
          <div className="w-full flex justify-center">
            <h1 className="text-xl md:text-4xl font-bold mt-[30px] md:mt-[50px]">
              Notice Board
            </h1>
          </div>

          <div className="w-full mx-auto bg-white shadow-md rounded-md overflow-hidden">
            <div className="text-xl font-semibold p-4 border-b border-gray-200">
              Notifications
            </div>
            <div>
              {notifications.map((notification) => (
                <NotificationItem key={notification.id} {...notification} />
              ))}
            </div>
          </div>
          {/* <div className="mt-[50px] flex flex-col gap-5">
            <div className="flex items-start p-4 bg-white shadow rounded-md">
              <div className="flex-grow">
                <div className="mr-3">
                  <button className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    Joined New User
                  </button>
                </div>
                <h3 className="text-gray-900 font-semibold">
                  New Registration: Finibus Bonorum et Malorum
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium
                </p>
                <p className="text-red-600 font-semibold mt-2">Allen Deu</p>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                <p>24 Nov 2018 at 9:30 AM</p>
              </div>
            </div>
            <div className="flex items-start p-4 bg-white shadow rounded-md">
              <div className="flex-grow">
                <div className="mr-3">
                  <button className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    Joined New User
                  </button>
                </div>
                <h3 className="text-gray-900 font-semibold">
                  New Registration: Finibus Bonorum et Malorum
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium
                </p>
                <p className="text-red-600 font-semibold mt-2">Allen Deu</p>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                <p>24 Nov 2018 at 9:30 AM</p>
              </div>
            </div>
            <div className="flex items-start p-4 bg-white shadow rounded-md">
              <div className="flex-grow">
                <div className="mr-3">
                  <button className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    Joined New User
                  </button>
                </div>
                <h3 className="text-gray-900 font-semibold">
                  New Registration: Finibus Bonorum et Malorum
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium
                </p>
                <p className="text-red-600 font-semibold mt-2">Allen Deu</p>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                <p>24 Nov 2018 at 9:30 AM</p>
              </div>
            </div>
            <div className="flex items-start p-4 bg-white shadow rounded-md">
              <div className="flex-grow">
                <div className="mr-3">
                  <button className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    Joined New User
                  </button>
                </div>
                <h3 className="text-gray-900 font-semibold">
                  New Registration: Finibus Bonorum et Malorum
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium
                </p>
                <p className="text-red-600 font-semibold mt-2">Allen Deu</p>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                <p>24 Nov 2018 at 9:30 AM</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </Layout>
  );
}

export default Notice;