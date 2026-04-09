import { Tags } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import {
  DeveloperPlanIds,
  DeveloperPlanIdsSet,
  DeveloperPlanIdsToTitle,
  ICoupon,
} from '../../types';

export const CouponDialog = ({
  open,
  setOpen,
  coupon,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  coupon: ICoupon;
}) => (
  <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent>
      <DialogHeader className="flex flex-col items-center justify-center text-center">
        <div className="mb-2 rounded-full bg-primary-foreground p-2">
          <Tags className="size-5 text-primary" />
        </div>
        <DialogTitle className="mb-2 inline-flex items-center gap-2">
          Your Coupon Has Been Applied!
        </DialogTitle>
        <DialogDescription className="font-medium">
          You can now choose a plan with a special discount.
        </DialogDescription>
      </DialogHeader>
      <DialogDescription className="flex flex-col items-center justify-center border border-dashed border-success p-4 font-medium">
        <div className="mb-4 flex gap-1 text-success">
          {coupon?.planIds
            ?.filter(plan => DeveloperPlanIdsSet.has(plan))
            ?.map((plan, index) => (
              <p
                key={index}
                className="rounded-full bg-success-foreground px-3 py-1 font-bold"
              >
                {DeveloperPlanIdsToTitle[plan as DeveloperPlanIds]}
              </p>
            ))}
        </div>
        <div className="flex flex-col items-center text-foreground">
          <h1 className="mb-2 text-5xl font-bold">
            50%
            {/* TODO: add back after orb fix coupon functionality */}
            {/* {coupon.type === 'percentage'
              ? `${coupon.discount * 100}%`
              : `$${coupon.discount}`} */}
          </h1>
          <h3 className="font-medium">First month</h3>
        </div>
      </DialogDescription>
      <DialogFooter>
        <div className="flex w-full justify-center">
          <DialogClose asChild>
            <Button variant="default">Continue</Button>
          </DialogClose>
        </div>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
