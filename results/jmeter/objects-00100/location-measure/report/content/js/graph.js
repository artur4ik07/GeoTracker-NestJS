/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 87.0, "minX": 0.0, "maxY": 1485.0, "series": [{"data": [[0.0, 87.0], [0.1, 121.0], [0.2, 133.0], [0.3, 145.0], [0.4, 158.0], [0.5, 167.0], [0.6, 176.0], [0.7, 189.0], [0.8, 196.0], [0.9, 209.0], [1.0, 227.0], [1.1, 238.0], [1.2, 247.0], [1.3, 260.0], [1.4, 277.0], [1.5, 291.0], [1.6, 300.0], [1.7, 321.0], [1.8, 331.0], [1.9, 342.0], [2.0, 348.0], [2.1, 354.0], [2.2, 360.0], [2.3, 365.0], [2.4, 369.0], [2.5, 371.0], [2.6, 372.0], [2.7, 375.0], [2.8, 380.0], [2.9, 382.0], [3.0, 385.0], [3.1, 388.0], [3.2, 393.0], [3.3, 397.0], [3.4, 406.0], [3.5, 411.0], [3.6, 416.0], [3.7, 419.0], [3.8, 422.0], [3.9, 425.0], [4.0, 426.0], [4.1, 428.0], [4.2, 432.0], [4.3, 433.0], [4.4, 436.0], [4.5, 439.0], [4.6, 440.0], [4.7, 443.0], [4.8, 444.0], [4.9, 446.0], [5.0, 447.0], [5.1, 448.0], [5.2, 450.0], [5.3, 451.0], [5.4, 453.0], [5.5, 454.0], [5.6, 455.0], [5.7, 456.0], [5.8, 457.0], [5.9, 458.0], [6.0, 459.0], [6.1, 459.0], [6.2, 460.0], [6.3, 461.0], [6.4, 462.0], [6.5, 463.0], [6.6, 465.0], [6.7, 466.0], [6.8, 468.0], [6.9, 470.0], [7.0, 472.0], [7.1, 473.0], [7.2, 474.0], [7.3, 475.0], [7.4, 476.0], [7.5, 478.0], [7.6, 478.0], [7.7, 480.0], [7.8, 480.0], [7.9, 481.0], [8.0, 482.0], [8.1, 483.0], [8.2, 484.0], [8.3, 484.0], [8.4, 486.0], [8.5, 486.0], [8.6, 487.0], [8.7, 488.0], [8.8, 489.0], [8.9, 489.0], [9.0, 490.0], [9.1, 491.0], [9.2, 491.0], [9.3, 492.0], [9.4, 493.0], [9.5, 494.0], [9.6, 495.0], [9.7, 496.0], [9.8, 497.0], [9.9, 498.0], [10.0, 498.0], [10.1, 499.0], [10.2, 501.0], [10.3, 502.0], [10.4, 502.0], [10.5, 503.0], [10.6, 504.0], [10.7, 505.0], [10.8, 506.0], [10.9, 506.0], [11.0, 507.0], [11.1, 507.0], [11.2, 508.0], [11.3, 509.0], [11.4, 509.0], [11.5, 510.0], [11.6, 511.0], [11.7, 511.0], [11.8, 512.0], [11.9, 513.0], [12.0, 513.0], [12.1, 514.0], [12.2, 515.0], [12.3, 515.0], [12.4, 516.0], [12.5, 517.0], [12.6, 517.0], [12.7, 518.0], [12.8, 518.0], [12.9, 519.0], [13.0, 520.0], [13.1, 520.0], [13.2, 520.0], [13.3, 521.0], [13.4, 522.0], [13.5, 522.0], [13.6, 523.0], [13.7, 524.0], [13.8, 524.0], [13.9, 524.0], [14.0, 525.0], [14.1, 525.0], [14.2, 526.0], [14.3, 526.0], [14.4, 526.0], [14.5, 527.0], [14.6, 527.0], [14.7, 528.0], [14.8, 528.0], [14.9, 529.0], [15.0, 529.0], [15.1, 530.0], [15.2, 530.0], [15.3, 531.0], [15.4, 531.0], [15.5, 532.0], [15.6, 532.0], [15.7, 533.0], [15.8, 534.0], [15.9, 534.0], [16.0, 534.0], [16.1, 535.0], [16.2, 535.0], [16.3, 536.0], [16.4, 536.0], [16.5, 537.0], [16.6, 537.0], [16.7, 537.0], [16.8, 538.0], [16.9, 539.0], [17.0, 539.0], [17.1, 540.0], [17.2, 540.0], [17.3, 541.0], [17.4, 541.0], [17.5, 542.0], [17.6, 543.0], [17.7, 543.0], [17.8, 544.0], [17.9, 544.0], [18.0, 545.0], [18.1, 545.0], [18.2, 545.0], [18.3, 546.0], [18.4, 546.0], [18.5, 547.0], [18.6, 548.0], [18.7, 548.0], [18.8, 548.0], [18.9, 549.0], [19.0, 550.0], [19.1, 551.0], [19.2, 552.0], [19.3, 552.0], [19.4, 553.0], [19.5, 554.0], [19.6, 554.0], [19.7, 554.0], [19.8, 555.0], [19.9, 555.0], [20.0, 556.0], [20.1, 557.0], [20.2, 557.0], [20.3, 558.0], [20.4, 558.0], [20.5, 559.0], [20.6, 559.0], [20.7, 560.0], [20.8, 560.0], [20.9, 561.0], [21.0, 562.0], [21.1, 563.0], [21.2, 564.0], [21.3, 564.0], [21.4, 564.0], [21.5, 565.0], [21.6, 565.0], [21.7, 566.0], [21.8, 567.0], [21.9, 567.0], [22.0, 567.0], [22.1, 568.0], [22.2, 569.0], [22.3, 569.0], [22.4, 570.0], [22.5, 570.0], [22.6, 570.0], [22.7, 571.0], [22.8, 572.0], [22.9, 572.0], [23.0, 573.0], [23.1, 574.0], [23.2, 574.0], [23.3, 575.0], [23.4, 575.0], [23.5, 576.0], [23.6, 577.0], [23.7, 577.0], [23.8, 578.0], [23.9, 578.0], [24.0, 578.0], [24.1, 579.0], [24.2, 580.0], [24.3, 580.0], [24.4, 581.0], [24.5, 581.0], [24.6, 582.0], [24.7, 583.0], [24.8, 583.0], [24.9, 584.0], [25.0, 584.0], [25.1, 584.0], [25.2, 585.0], [25.3, 585.0], [25.4, 586.0], [25.5, 586.0], [25.6, 587.0], [25.7, 588.0], [25.8, 588.0], [25.9, 589.0], [26.0, 590.0], [26.1, 591.0], [26.2, 591.0], [26.3, 592.0], [26.4, 592.0], [26.5, 593.0], [26.6, 593.0], [26.7, 594.0], [26.8, 595.0], [26.9, 595.0], [27.0, 595.0], [27.1, 596.0], [27.2, 596.0], [27.3, 597.0], [27.4, 597.0], [27.5, 598.0], [27.6, 598.0], [27.7, 598.0], [27.8, 599.0], [27.9, 599.0], [28.0, 600.0], [28.1, 601.0], [28.2, 602.0], [28.3, 602.0], [28.4, 603.0], [28.5, 603.0], [28.6, 604.0], [28.7, 604.0], [28.8, 605.0], [28.9, 606.0], [29.0, 606.0], [29.1, 607.0], [29.2, 607.0], [29.3, 608.0], [29.4, 609.0], [29.5, 609.0], [29.6, 610.0], [29.7, 611.0], [29.8, 611.0], [29.9, 612.0], [30.0, 612.0], [30.1, 613.0], [30.2, 613.0], [30.3, 614.0], [30.4, 615.0], [30.5, 615.0], [30.6, 616.0], [30.7, 617.0], [30.8, 617.0], [30.9, 618.0], [31.0, 618.0], [31.1, 619.0], [31.2, 620.0], [31.3, 621.0], [31.4, 622.0], [31.5, 622.0], [31.6, 623.0], [31.7, 623.0], [31.8, 624.0], [31.9, 624.0], [32.0, 625.0], [32.1, 626.0], [32.2, 626.0], [32.3, 627.0], [32.4, 628.0], [32.5, 628.0], [32.6, 629.0], [32.7, 629.0], [32.8, 630.0], [32.9, 630.0], [33.0, 631.0], [33.1, 631.0], [33.2, 632.0], [33.3, 633.0], [33.4, 634.0], [33.5, 634.0], [33.6, 634.0], [33.7, 635.0], [33.8, 636.0], [33.9, 636.0], [34.0, 637.0], [34.1, 637.0], [34.2, 638.0], [34.3, 638.0], [34.4, 639.0], [34.5, 639.0], [34.6, 639.0], [34.7, 640.0], [34.8, 640.0], [34.9, 640.0], [35.0, 641.0], [35.1, 641.0], [35.2, 641.0], [35.3, 642.0], [35.4, 642.0], [35.5, 643.0], [35.6, 643.0], [35.7, 644.0], [35.8, 644.0], [35.9, 645.0], [36.0, 645.0], [36.1, 645.0], [36.2, 646.0], [36.3, 646.0], [36.4, 647.0], [36.5, 647.0], [36.6, 648.0], [36.7, 648.0], [36.8, 648.0], [36.9, 649.0], [37.0, 649.0], [37.1, 650.0], [37.2, 650.0], [37.3, 650.0], [37.4, 651.0], [37.5, 651.0], [37.6, 651.0], [37.7, 652.0], [37.8, 652.0], [37.9, 653.0], [38.0, 653.0], [38.1, 654.0], [38.2, 654.0], [38.3, 654.0], [38.4, 655.0], [38.5, 655.0], [38.6, 656.0], [38.7, 656.0], [38.8, 656.0], [38.9, 656.0], [39.0, 657.0], [39.1, 657.0], [39.2, 657.0], [39.3, 657.0], [39.4, 658.0], [39.5, 658.0], [39.6, 658.0], [39.7, 659.0], [39.8, 659.0], [39.9, 659.0], [40.0, 660.0], [40.1, 660.0], [40.2, 660.0], [40.3, 661.0], [40.4, 661.0], [40.5, 661.0], [40.6, 662.0], [40.7, 662.0], [40.8, 662.0], [40.9, 662.0], [41.0, 663.0], [41.1, 663.0], [41.2, 663.0], [41.3, 664.0], [41.4, 664.0], [41.5, 664.0], [41.6, 664.0], [41.7, 665.0], [41.8, 665.0], [41.9, 665.0], [42.0, 665.0], [42.1, 666.0], [42.2, 666.0], [42.3, 666.0], [42.4, 667.0], [42.5, 667.0], [42.6, 667.0], [42.7, 668.0], [42.8, 668.0], [42.9, 668.0], [43.0, 669.0], [43.1, 669.0], [43.2, 669.0], [43.3, 669.0], [43.4, 670.0], [43.5, 670.0], [43.6, 670.0], [43.7, 671.0], [43.8, 671.0], [43.9, 671.0], [44.0, 671.0], [44.1, 672.0], [44.2, 672.0], [44.3, 672.0], [44.4, 672.0], [44.5, 673.0], [44.6, 673.0], [44.7, 673.0], [44.8, 673.0], [44.9, 673.0], [45.0, 674.0], [45.1, 674.0], [45.2, 674.0], [45.3, 675.0], [45.4, 675.0], [45.5, 675.0], [45.6, 675.0], [45.7, 676.0], [45.8, 676.0], [45.9, 676.0], [46.0, 676.0], [46.1, 677.0], [46.2, 677.0], [46.3, 677.0], [46.4, 677.0], [46.5, 678.0], [46.6, 678.0], [46.7, 678.0], [46.8, 678.0], [46.9, 678.0], [47.0, 679.0], [47.1, 679.0], [47.2, 679.0], [47.3, 679.0], [47.4, 680.0], [47.5, 680.0], [47.6, 680.0], [47.7, 680.0], [47.8, 680.0], [47.9, 681.0], [48.0, 681.0], [48.1, 681.0], [48.2, 681.0], [48.3, 682.0], [48.4, 682.0], [48.5, 682.0], [48.6, 682.0], [48.7, 683.0], [48.8, 683.0], [48.9, 683.0], [49.0, 683.0], [49.1, 684.0], [49.2, 684.0], [49.3, 684.0], [49.4, 684.0], [49.5, 685.0], [49.6, 685.0], [49.7, 685.0], [49.8, 685.0], [49.9, 685.0], [50.0, 686.0], [50.1, 686.0], [50.2, 686.0], [50.3, 687.0], [50.4, 687.0], [50.5, 687.0], [50.6, 687.0], [50.7, 687.0], [50.8, 688.0], [50.9, 688.0], [51.0, 688.0], [51.1, 688.0], [51.2, 688.0], [51.3, 689.0], [51.4, 689.0], [51.5, 689.0], [51.6, 689.0], [51.7, 689.0], [51.8, 690.0], [51.9, 690.0], [52.0, 690.0], [52.1, 691.0], [52.2, 691.0], [52.3, 691.0], [52.4, 691.0], [52.5, 692.0], [52.6, 692.0], [52.7, 692.0], [52.8, 692.0], [52.9, 693.0], [53.0, 693.0], [53.1, 693.0], [53.2, 693.0], [53.3, 694.0], [53.4, 694.0], [53.5, 694.0], [53.6, 695.0], [53.7, 695.0], [53.8, 695.0], [53.9, 696.0], [54.0, 696.0], [54.1, 696.0], [54.2, 697.0], [54.3, 697.0], [54.4, 697.0], [54.5, 697.0], [54.6, 698.0], [54.7, 698.0], [54.8, 698.0], [54.9, 698.0], [55.0, 699.0], [55.1, 699.0], [55.2, 699.0], [55.3, 700.0], [55.4, 700.0], [55.5, 700.0], [55.6, 700.0], [55.7, 701.0], [55.8, 701.0], [55.9, 701.0], [56.0, 701.0], [56.1, 701.0], [56.2, 702.0], [56.3, 702.0], [56.4, 702.0], [56.5, 703.0], [56.6, 703.0], [56.7, 703.0], [56.8, 704.0], [56.9, 704.0], [57.0, 704.0], [57.1, 704.0], [57.2, 705.0], [57.3, 705.0], [57.4, 705.0], [57.5, 705.0], [57.6, 706.0], [57.7, 706.0], [57.8, 706.0], [57.9, 706.0], [58.0, 707.0], [58.1, 707.0], [58.2, 708.0], [58.3, 708.0], [58.4, 708.0], [58.5, 708.0], [58.6, 709.0], [58.7, 709.0], [58.8, 709.0], [58.9, 710.0], [59.0, 710.0], [59.1, 710.0], [59.2, 711.0], [59.3, 711.0], [59.4, 711.0], [59.5, 712.0], [59.6, 712.0], [59.7, 713.0], [59.8, 713.0], [59.9, 713.0], [60.0, 713.0], [60.1, 714.0], [60.2, 714.0], [60.3, 714.0], [60.4, 715.0], [60.5, 715.0], [60.6, 716.0], [60.7, 716.0], [60.8, 716.0], [60.9, 716.0], [61.0, 717.0], [61.1, 717.0], [61.2, 717.0], [61.3, 718.0], [61.4, 718.0], [61.5, 718.0], [61.6, 719.0], [61.7, 719.0], [61.8, 719.0], [61.9, 720.0], [62.0, 720.0], [62.1, 720.0], [62.2, 721.0], [62.3, 721.0], [62.4, 721.0], [62.5, 721.0], [62.6, 722.0], [62.7, 722.0], [62.8, 722.0], [62.9, 723.0], [63.0, 723.0], [63.1, 723.0], [63.2, 724.0], [63.3, 724.0], [63.4, 724.0], [63.5, 724.0], [63.6, 725.0], [63.7, 725.0], [63.8, 725.0], [63.9, 726.0], [64.0, 726.0], [64.1, 726.0], [64.2, 726.0], [64.3, 727.0], [64.4, 727.0], [64.5, 727.0], [64.6, 727.0], [64.7, 728.0], [64.8, 728.0], [64.9, 728.0], [65.0, 729.0], [65.1, 729.0], [65.2, 730.0], [65.3, 730.0], [65.4, 730.0], [65.5, 731.0], [65.6, 731.0], [65.7, 731.0], [65.8, 731.0], [65.9, 732.0], [66.0, 732.0], [66.1, 732.0], [66.2, 733.0], [66.3, 733.0], [66.4, 733.0], [66.5, 734.0], [66.6, 734.0], [66.7, 734.0], [66.8, 735.0], [66.9, 735.0], [67.0, 735.0], [67.1, 736.0], [67.2, 736.0], [67.3, 736.0], [67.4, 736.0], [67.5, 737.0], [67.6, 737.0], [67.7, 737.0], [67.8, 737.0], [67.9, 738.0], [68.0, 738.0], [68.1, 738.0], [68.2, 738.0], [68.3, 739.0], [68.4, 739.0], [68.5, 740.0], [68.6, 740.0], [68.7, 740.0], [68.8, 740.0], [68.9, 741.0], [69.0, 741.0], [69.1, 742.0], [69.2, 742.0], [69.3, 742.0], [69.4, 742.0], [69.5, 743.0], [69.6, 743.0], [69.7, 743.0], [69.8, 744.0], [69.9, 744.0], [70.0, 744.0], [70.1, 745.0], [70.2, 745.0], [70.3, 746.0], [70.4, 746.0], [70.5, 746.0], [70.6, 747.0], [70.7, 747.0], [70.8, 747.0], [70.9, 748.0], [71.0, 748.0], [71.1, 748.0], [71.2, 749.0], [71.3, 749.0], [71.4, 749.0], [71.5, 750.0], [71.6, 750.0], [71.7, 750.0], [71.8, 751.0], [71.9, 751.0], [72.0, 751.0], [72.1, 751.0], [72.2, 752.0], [72.3, 752.0], [72.4, 752.0], [72.5, 753.0], [72.6, 753.0], [72.7, 753.0], [72.8, 754.0], [72.9, 754.0], [73.0, 754.0], [73.1, 755.0], [73.2, 755.0], [73.3, 755.0], [73.4, 756.0], [73.5, 756.0], [73.6, 757.0], [73.7, 757.0], [73.8, 757.0], [73.9, 758.0], [74.0, 758.0], [74.1, 758.0], [74.2, 759.0], [74.3, 759.0], [74.4, 759.0], [74.5, 760.0], [74.6, 760.0], [74.7, 761.0], [74.8, 761.0], [74.9, 761.0], [75.0, 762.0], [75.1, 762.0], [75.2, 762.0], [75.3, 763.0], [75.4, 763.0], [75.5, 763.0], [75.6, 764.0], [75.7, 764.0], [75.8, 764.0], [75.9, 765.0], [76.0, 765.0], [76.1, 765.0], [76.2, 766.0], [76.3, 766.0], [76.4, 766.0], [76.5, 767.0], [76.6, 767.0], [76.7, 767.0], [76.8, 768.0], [76.9, 768.0], [77.0, 769.0], [77.1, 769.0], [77.2, 769.0], [77.3, 770.0], [77.4, 770.0], [77.5, 771.0], [77.6, 771.0], [77.7, 771.0], [77.8, 772.0], [77.9, 772.0], [78.0, 772.0], [78.1, 772.0], [78.2, 773.0], [78.3, 773.0], [78.4, 773.0], [78.5, 774.0], [78.6, 774.0], [78.7, 774.0], [78.8, 775.0], [78.9, 775.0], [79.0, 775.0], [79.1, 776.0], [79.2, 776.0], [79.3, 776.0], [79.4, 777.0], [79.5, 777.0], [79.6, 777.0], [79.7, 777.0], [79.8, 778.0], [79.9, 778.0], [80.0, 778.0], [80.1, 778.0], [80.2, 779.0], [80.3, 779.0], [80.4, 779.0], [80.5, 779.0], [80.6, 780.0], [80.7, 780.0], [80.8, 781.0], [80.9, 781.0], [81.0, 781.0], [81.1, 782.0], [81.2, 782.0], [81.3, 782.0], [81.4, 783.0], [81.5, 783.0], [81.6, 783.0], [81.7, 784.0], [81.8, 784.0], [81.9, 784.0], [82.0, 785.0], [82.1, 785.0], [82.2, 785.0], [82.3, 786.0], [82.4, 786.0], [82.5, 787.0], [82.6, 787.0], [82.7, 787.0], [82.8, 788.0], [82.9, 788.0], [83.0, 789.0], [83.1, 789.0], [83.2, 789.0], [83.3, 789.0], [83.4, 790.0], [83.5, 790.0], [83.6, 790.0], [83.7, 791.0], [83.8, 791.0], [83.9, 791.0], [84.0, 791.0], [84.1, 791.0], [84.2, 792.0], [84.3, 792.0], [84.4, 792.0], [84.5, 793.0], [84.6, 793.0], [84.7, 793.0], [84.8, 794.0], [84.9, 794.0], [85.0, 794.0], [85.1, 794.0], [85.2, 795.0], [85.3, 795.0], [85.4, 796.0], [85.5, 796.0], [85.6, 796.0], [85.7, 797.0], [85.8, 797.0], [85.9, 798.0], [86.0, 798.0], [86.1, 798.0], [86.2, 799.0], [86.3, 799.0], [86.4, 799.0], [86.5, 800.0], [86.6, 800.0], [86.7, 801.0], [86.8, 801.0], [86.9, 802.0], [87.0, 802.0], [87.1, 802.0], [87.2, 803.0], [87.3, 803.0], [87.4, 803.0], [87.5, 803.0], [87.6, 804.0], [87.7, 804.0], [87.8, 805.0], [87.9, 805.0], [88.0, 805.0], [88.1, 806.0], [88.2, 806.0], [88.3, 807.0], [88.4, 807.0], [88.5, 808.0], [88.6, 808.0], [88.7, 809.0], [88.8, 809.0], [88.9, 809.0], [89.0, 810.0], [89.1, 810.0], [89.2, 811.0], [89.3, 811.0], [89.4, 812.0], [89.5, 812.0], [89.6, 813.0], [89.7, 813.0], [89.8, 813.0], [89.9, 814.0], [90.0, 814.0], [90.1, 814.0], [90.2, 815.0], [90.3, 815.0], [90.4, 816.0], [90.5, 817.0], [90.6, 817.0], [90.7, 818.0], [90.8, 818.0], [90.9, 819.0], [91.0, 819.0], [91.1, 820.0], [91.2, 821.0], [91.3, 821.0], [91.4, 822.0], [91.5, 822.0], [91.6, 822.0], [91.7, 823.0], [91.8, 823.0], [91.9, 824.0], [92.0, 824.0], [92.1, 825.0], [92.2, 826.0], [92.3, 826.0], [92.4, 827.0], [92.5, 827.0], [92.6, 829.0], [92.7, 829.0], [92.8, 830.0], [92.9, 830.0], [93.0, 831.0], [93.1, 832.0], [93.2, 832.0], [93.3, 833.0], [93.4, 834.0], [93.5, 834.0], [93.6, 835.0], [93.7, 835.0], [93.8, 835.0], [93.9, 836.0], [94.0, 836.0], [94.1, 837.0], [94.2, 837.0], [94.3, 838.0], [94.4, 839.0], [94.5, 840.0], [94.6, 841.0], [94.7, 842.0], [94.8, 843.0], [94.9, 845.0], [95.0, 845.0], [95.1, 846.0], [95.2, 847.0], [95.3, 848.0], [95.4, 849.0], [95.5, 850.0], [95.6, 851.0], [95.7, 852.0], [95.8, 852.0], [95.9, 853.0], [96.0, 854.0], [96.1, 856.0], [96.2, 858.0], [96.3, 859.0], [96.4, 861.0], [96.5, 864.0], [96.6, 866.0], [96.7, 868.0], [96.8, 869.0], [96.9, 872.0], [97.0, 875.0], [97.1, 880.0], [97.2, 884.0], [97.3, 890.0], [97.4, 893.0], [97.5, 896.0], [97.6, 905.0], [97.7, 915.0], [97.8, 921.0], [97.9, 925.0], [98.0, 928.0], [98.1, 933.0], [98.2, 945.0], [98.3, 951.0], [98.4, 953.0], [98.5, 958.0], [98.6, 961.0], [98.7, 966.0], [98.8, 973.0], [98.9, 976.0], [99.0, 978.0], [99.1, 988.0], [99.2, 1006.0], [99.3, 1042.0], [99.4, 1065.0], [99.5, 1085.0], [99.6, 1097.0], [99.7, 1130.0], [99.8, 1187.0], [99.9, 1239.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 2684.0, "series": [{"data": [[0.0, 4.0], [600.0, 2349.0], [700.0, 2684.0], [200.0, 66.0], [800.0, 957.0], [900.0, 139.0], [1000.0, 41.0], [1100.0, 15.0], [1200.0, 11.0], [300.0, 148.0], [1300.0, 3.0], [1400.0, 2.0], [100.0, 67.0], [400.0, 585.0], [500.0, 1531.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 877.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7725.0, "series": [{"data": [[0.0, 877.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7725.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 29.103070175438596, "minX": 1.79683446E12, "maxY": 49.96763678696161, "series": [{"data": [[1.79683458E12, 49.682160477797964], [1.79683446E12, 29.103070175438596], [1.79683452E12, 49.96763678696161]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683458E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 213.6842105263158, "minX": 1.0, "maxY": 1013.2857142857142, "series": [{"data": [[2.0, 805.0], [3.0, 809.0], [4.0, 811.0], [5.0, 707.0], [6.0, 717.0], [7.0, 716.0], [8.0, 724.0], [9.0, 724.0], [10.0, 721.0], [11.0, 729.0], [12.0, 1013.2857142857142], [13.0, 499.91666666666674], [14.0, 242.12500000000003], [15.0, 238.78947368421052], [16.0, 213.6842105263158], [17.0, 236.0909090909091], [18.0, 368.125], [19.0, 420.70000000000005], [20.0, 363.5], [21.0, 299.31818181818187], [22.0, 269.70588235294116], [23.0, 236.42857142857144], [24.0, 358.0], [25.0, 543.5], [26.0, 571.0], [27.0, 689.9230769230769], [28.0, 474.40000000000003], [29.0, 425.14285714285717], [30.0, 383.52941176470586], [31.0, 476.8333333333333], [32.0, 569.0000000000001], [33.0, 537.8750000000001], [34.0, 450.4736842105262], [35.0, 395.5555555555556], [36.0, 399.15000000000003], [37.0, 404.61904761904765], [38.0, 415.57142857142856], [39.0, 508.55555555555554], [40.0, 582.3333333333333], [41.0, 527.4736842105264], [42.0, 474.28571428571433], [43.0, 521.3684210526316], [44.0, 542.4000000000001], [45.0, 540.875], [46.0, 730.6363636363636], [47.0, 723.8571428571429], [48.0, 722.5], [49.0, 849.6], [50.0, 684.0232326997146], [1.0, 776.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.73378284119971, 669.6262497093707]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1352.8, "minX": 1.79683446E12, "maxY": 19815.966666666667, "series": [{"data": [[1.79683458E12, 17766.55], [1.79683446E12, 2103.9666666666667], [1.79683452E12, 19815.966666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683458E12, 11424.633333333333], [1.79683446E12, 1352.8], [1.79683452E12, 12741.833333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683458E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 402.1447368421054, "minX": 1.79683446E12, "maxY": 693.9813736903382, "series": [{"data": [[1.79683458E12, 674.1358088808091], [1.79683446E12, 402.1447368421054], [1.79683452E12, 693.9813736903382]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683458E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 402.03508771929864, "minX": 1.79683446E12, "maxY": 693.953899883584, "series": [{"data": [[1.79683458E12, 674.1243832770705], [1.79683446E12, 402.03508771929864], [1.79683452E12, 693.953899883584]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683458E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 1.6748896390547907, "minX": 1.79683446E12, "maxY": 30.859649122807042, "series": [{"data": [[1.79683458E12, 1.6748896390547907], [1.79683446E12, 30.859649122807042], [1.79683452E12, 4.816065192083813]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683458E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 87.0, "minX": 1.79683446E12, "maxY": 1485.0, "series": [{"data": [[1.79683458E12, 1367.0], [1.79683446E12, 1485.0], [1.79683452E12, 1288.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683458E12, 800.8000000000002], [1.79683446E12, 590.3], [1.79683452E12, 834.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683458E12, 899.48], [1.79683446E12, 1223.43], [1.79683452E12, 1042.1599999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683458E12, 821.0], [1.79683446E12, 714.1499999999991], [1.79683452E12, 867.1999999999998]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683458E12, 366.0], [1.79683446E12, 87.0], [1.79683452E12, 411.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683458E12, 687.0], [1.79683446E12, 379.5], [1.79683452E12, 699.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683458E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 160.0, "minX": 36.0, "maxY": 910.0, "series": [{"data": [[36.0, 160.0], [48.0, 910.0], [50.0, 708.5], [53.0, 869.0], [56.0, 781.5], [59.0, 418.0], [58.0, 792.0], [60.0, 804.5], [63.0, 794.0], [62.0, 720.0], [64.0, 721.0], [67.0, 745.0], [66.0, 772.0], [65.0, 762.0], [70.0, 722.5], [69.0, 700.0], [68.0, 701.0], [71.0, 702.0], [73.0, 679.0], [74.0, 634.5], [75.0, 702.0], [72.0, 705.5], [78.0, 638.0], [76.0, 735.5], [77.0, 625.0], [79.0, 720.0], [80.0, 597.0], [81.0, 581.5], [85.0, 511.5], [84.0, 621.5], [87.0, 528.5], [86.0, 619.5], [91.0, 596.0], [90.0, 607.5], [92.0, 551.5], [96.0, 461.5], [104.0, 491.0], [114.0, 472.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 114.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 160.0, "minX": 36.0, "maxY": 910.0, "series": [{"data": [[36.0, 160.0], [48.0, 910.0], [50.0, 708.5], [53.0, 869.0], [56.0, 781.5], [59.0, 418.0], [58.0, 792.0], [60.0, 804.5], [63.0, 794.0], [62.0, 720.0], [64.0, 721.0], [67.0, 745.0], [66.0, 772.0], [65.0, 762.0], [70.0, 722.0], [69.0, 700.0], [68.0, 700.5], [71.0, 702.0], [73.0, 679.0], [74.0, 634.5], [75.0, 702.0], [72.0, 705.5], [78.0, 638.0], [76.0, 735.5], [77.0, 625.0], [79.0, 720.0], [80.0, 597.0], [81.0, 581.5], [85.0, 511.5], [84.0, 621.5], [87.0, 528.5], [86.0, 619.5], [91.0, 596.0], [90.0, 607.5], [92.0, 551.5], [96.0, 461.5], [104.0, 491.0], [114.0, 472.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 114.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 8.35, "minX": 1.79683446E12, "maxY": 71.66666666666667, "series": [{"data": [[1.79683458E12, 63.35], [1.79683446E12, 8.35], [1.79683452E12, 71.66666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683458E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 7.6, "minX": 1.79683446E12, "maxY": 71.58333333333333, "series": [{"data": [[1.79683458E12, 64.18333333333334], [1.79683446E12, 7.6], [1.79683452E12, 71.58333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683458E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 7.6, "minX": 1.79683446E12, "maxY": 71.58333333333333, "series": [{"data": [[1.79683458E12, 64.18333333333334], [1.79683446E12, 7.6], [1.79683452E12, 71.58333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683458E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 7.6, "minX": 1.79683446E12, "maxY": 71.58333333333333, "series": [{"data": [[1.79683458E12, 64.18333333333334], [1.79683446E12, 7.6], [1.79683452E12, 71.58333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683458E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

